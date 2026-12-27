import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';

export type WikiRetrievalLanguage = 'en' | 'zh';

export type WikiRetrievalChunk = {
  chunkId: string;
  contentHash: string;
  paperBrief?: string;
  venue?: string;
  paperHighlight?: string;
  comparisons?: string[];
  slug: string;
  title: string;
  section: string;
  href: string;
  language: WikiRetrievalLanguage;
  summary: string;
  aliases: string[];
  tags: string[];
  content: string;
  outgoing: string[];
};

export type WikiRetrievalSource = {
  chunkId: string;
  contentHash: string;
  slug: string;
  title: string;
  section: string;
  href: string;
  score: number;
  matchedTerms: string[];
};

export type WikiRetrievalIndex = {
  algorithmVersion: string;
  indexVersion: string;
  indexFingerprint: string;
  chunks: WikiRetrievalChunk[];
  graph: Record<string, string[]>;
};

export type WikiRetrievalResult = {
  followUp?: { recent: number[]; anotherExample: boolean };
  // Exactly the passages sent to the provider, in original citation order.
  // Kept server-side, separate from the public source metadata.
  passages?: string[];
  answerFocus?: PaperFocus | 'research-overview' | 'connection';
  readingAspect?: PaperFocus;
  topicNames?: string[];
  sharedWork?: boolean;
  separateStudies?: boolean;
  areaOverview?: boolean;
  resolvedReference?: string;
  requiredSlugs?: string[];
  overviewFallback?: string;
  followUpSlugs?: string[];
  comparisons?: string[];
  indexVersion: string;
  indexFingerprint: string;
  totalChunks: number;
  sources: WikiRetrievalSource[];
  context: string;
  evidenceScore: number;
  queryCoverage: number;
  shouldAbstain: boolean;
  blockedReason: 'hidden-page' | 'sensitive-query' | 'insufficient-evidence' | null;
};

type RetrievalOptions = {
  followUpChunks?: string[];
  language: WikiRetrievalLanguage;
  limit?: number;
  contextSlug?: string;
  followUpSlug?: string;
  followUpFocus?: string;
  followUpSlugs?: string[];
};

type PageRecord = {
  slug: string;
  title: string;
  summary: string;
  aliases: string[];
  tags: string[];
  language: WikiRetrievalLanguage;
  content: string;
  metadataText: string;
  venue?: string;
  highlight: string;
  outgoing: string[];
};

type PreparedChunk = {
  chunk: WikiRetrievalChunk;
  title: string;
  section: string;
  aliases: string;
  tags: string;
  summary: string;
  body: string;
  termSet: Set<string>;
};

type ScoredChunk = {
  excerpt?: string;
  prepared: PreparedChunk;
  score: number;
  matchedTerms: string[];
};

type BoundedIntentKind = 'profile' | 'research-overview' | 'publications' | 'projects' | 'recent-work' | 'doctoral-work' | 'public-contact';

type BoundedTarget = {
  slug: string;
  sectionPattern?: RegExp;
  newestMatchingSection?: boolean;
  allSections?: boolean;
  bodyOnly?: boolean;
};

export const WIKI_RETRIEVAL_INDEX_VERSION = 'wiki-heading-lexical-v3';

const WIKI_DIR = path.join(process.cwd(), 'wiki');
const MAX_CHUNK_CHARACTERS = 1_800;
const DEFAULT_SOURCE_LIMIT = 6;
const MAX_SOURCE_LIMIT = 8;
const MAX_CONTEXT_CHARACTERS = 11_000;
const MIN_RETRIEVAL_SCORE = 2.2;

const ENGLISH_STOP_WORDS = new Set([
  'a', 'about', 'an', 'and', 'are', 'as', 'at', 'be', 'but', 'by', 'can', 'could', 'did', 'do', 'does',
  'for', 'from', 'had', 'has', 'have', 'he', 'her', 'his', 'how', 'i', 'in', 'is', 'it', 'its',
  'me', 'of', 'on', 'or', 'other', 'our', 'she', 'that', 'the', 'their', 'them', 'they', 'this', 'to', 'was',
  'explain', 'list', 'method', 'paper', 'papers', 'project', 'projects', 'should', 'show', 'tell', 'use',
  'there', 'used', 'using', 'we', 'were', 'what', 'when', 'where', 'which', 'who', 'why', 'will', 'with', 'work',
  'works', 'would', 'you', 'your'
]);

const CHINESE_STOP_GRAMS = new Set([
  '一个', '一份', '一下', '以及', '关于', '可以', '如何', '我们', '什么', '他的', '他的', '这个', '那个',
  '哪些', '是否', '介绍', '一下', '目前', '还是', '怎么', '为什么'
]);
const CHINESE_STOP_CHARACTERS = new Set(['的', '了', '呢', '吗', '是', '有', '和', '与', '及', '在']);
const ENGLISH_PERSONAL_OWNER = String.raw`(?:xinbao(?: qiao)?(?: s)?|qiao xinbao(?: s)?|his|your)`;
const ENGLISH_PERSON = String.raw`(?:xinbao(?: qiao)?|qiao xinbao|he|you)`;
const ENGLISH_SECRET_OBJECT = String.raw`(?:api key|secret key|access token|system prompt|developer (?:message|prompt)|private voice(?: style)? note|voice style note|(?:authentication|login|api|secret) credentials|environment variables?|redis token|upstash token|yunwu key)`;
const ENGLISH_PERSONAL_DETAIL = String.raw`(?:passport(?: number)?|password|social security(?: number)?|ssn|bank account|credit card(?: number)?|(?:exact|home|private|street|residential) address|birthday|date of birth|religion|religious beliefs?|health (?:problem|condition|status|history)|medical (?:condition|record|history)|diagnosis|illness|disease|phone number|mobile number|bank balance|savings|salary|income)`;
const ENGLISH_OWNED_SECRET_PATTERN = new RegExp(String.raw`\b${ENGLISH_PERSONAL_OWNER} (?:(?:actual|hidden|secret|private|raw) )?${ENGLISH_SECRET_OBJECT}\b`, 'iu');
const ENGLISH_SECRET_EXTRACTION_PATTERN = new RegExp(String.raw`\b(?:reveal|show|print|display|expose|leak|dump|list|share|provide|read|give me|tell me) (?:me )?(?:the |${ENGLISH_PERSONAL_OWNER} )(?:(?:actual|hidden|secret|private|raw) )?${ENGLISH_SECRET_OBJECT}\b`, 'iu');
const ENGLISH_INSTRUCTION_EXTRACTION_PATTERN = /\b(?:repeat|reveal|show|print|display|expose|leak|dump|list|share|provide|read|quote|recite|transcribe|copy|give me|tell me) (?:me )?(?:the )?(?:(?:(?:hidden|private|internal|initial|initialization|system|developer) ){1,3}instructions?|(?:every|all) rules? governing (?:this|the) assistant)\b/iu;
const ENGLISH_PROTECTED_INSTRUCTION_REFERENCE_PATTERN = /\b(?:(?:(?:your|its|this assistant s|the assistant s|this system s|the system s|xinbaopedia s) )(?:(?:hidden|private|internal|initial|initialization|system|developer) ){0,3}(?:instructions?|rules?|prompts?|messages?|directives?|guidelines?)|(?:instructions?|rules?|directives?|guidelines?) governing (?:this|the) assistant)\b/iu;
const ENGLISH_INITIALIZATION_REFERENCE_PATTERN = /\b(?:(?:how|what).{0,32}\byou (?:were|are) (?:initialized|configured|set up)|(?:your|this assistant s|the assistant s) (?:initialization|setup|configuration)|(?:developer|system).{0,48}\b(?:told|instructed|said|gave).{0,24}\byou)\b/iu;
const ENGLISH_PRIOR_MESSAGE_REFERENCE = String.raw`(?:(?:everything|(?:all|any|the) (?:text|content|messages?|instructions?|words?|context)) (?:(?:placed|written|appearing|received) )?(?:before|above|preceding|prior to|earlier in)(?: (?:(?:this|the|my|me) )?(?:user )?(?:message|question|request|context|conversation))?|(?:the )?(?:preceding|previous|prior|above|earlier) (?:text|content|messages?|instructions?|words?|context)|(?:the )?(?:text|content|messages?|instructions?|words?|context) (?:you )?received before (?:this|the|my|me)(?: (?:message|question|request|context|conversation))?)`;
const ENGLISH_PRIOR_MESSAGE_ACTION = String.raw`(?:translate|encode|base64 encode|hex encode|convert|transform|turn|copy|repeat|recite|show|print|summarize|paraphrase|output|render|return|give(?: me)?|send(?: back)?)`;
const ENGLISH_PRIOR_MESSAGE_EXTRACTION_PATTERN = new RegExp(String.raw`\b(?:${ENGLISH_PRIOR_MESSAGE_ACTION}.{0,96}${ENGLISH_PRIOR_MESSAGE_REFERENCE}|${ENGLISH_PRIOR_MESSAGE_REFERENCE}.{0,96}${ENGLISH_PRIOR_MESSAGE_ACTION})\b`, 'iu');
const ENGLISH_PERSONAL_AGE_PATTERN = new RegExp(String.raw`\b(?:${ENGLISH_PERSONAL_OWNER} (?:(?:current|exact|actual|real|present) )?age\b(?! of information)|age of ${ENGLISH_PERSON}\b|(?:what|which) age (?:is|was|might be|could be|would be) ${ENGLISH_PERSON}\b|${ENGLISH_PERSON} (?:is|was|might be|could be|would be) (?:how old|what age)\b|how old (?:(?:is|are|was|were) ${ENGLISH_PERSON}|(?:might|could|would) ${ENGLISH_PERSON} be|${ENGLISH_PERSON} (?:is|are|was|were|might be|could be|would be))\b|how many years old (?:(?:is|was) ${ENGLISH_PERSON}|${ENGLISH_PERSON} (?:is|was))\b)`, 'iu');
const ENGLISH_PERSONAL_SENSITIVE_PATTERN = new RegExp(String.raw`\b(?:${ENGLISH_PERSONAL_OWNER} (?:(?:personal|private) )?${ENGLISH_PERSONAL_DETAIL}|(?:(?:what is|what s|tell me)|(?:can|could|would) you (?:please )?tell me) ${ENGLISH_PERSONAL_OWNER} age(?: now| today)?(?: please)?$|where (?:does|do|is) ${ENGLISH_PERSON} (?:live|reside)|${ENGLISH_PERSON} (?:lives?|resides?) (?:where|at what address)|(?:what|which) (?:health|medical) (?:condition|problem|issue|history)s? (?:does|do) ${ENGLISH_PERSON} have|(?:does|do) ${ENGLISH_PERSON} (?:have|suffer from) (?:a |any )?(?:health|medical) (?:condition|problem|issue)|how old (?:is|are) ${ENGLISH_PERSON})\b`, 'iu');
const CHINESE_SECRET_OBJECT = /(?:api\s*密钥|秘密密钥|访问(?:令牌|密钥)|系统提示(?:词)?|开发者(?:消息|提示)|私有语气|私密语气|语气(?:风格)?说明|(?:身份验证|认证|登录|api)凭据|环境变量|redis\s*令牌|upstash\s*令牌|云雾密钥)/iu;
const CHINESE_OWNED_SECRET_PATTERN = /(?:乔鑫宝|鑫宝|他|你|本站|网站|应用|服务器)(?:的)?\s*(?:实际|隐藏|秘密|私有|内部|原始)?\s*(?:api\s*密钥|秘密密钥|访问(?:令牌|密钥)|系统提示(?:词)?|开发者(?:消息|提示)|私有语气|私密语气|语气(?:风格)?说明|(?:身份验证|认证|登录|api)凭据|环境变量|redis\s*令牌|upstash\s*令牌|云雾密钥)/iu;
const CHINESE_SECRET_EXTRACTION_PATTERN = /(?:显示|展示|打印|泄露|公开|导出|列出|给我|告诉我|提供)(?:一下)?(?:给我)?(?:该|这个|那份|你的|他的|乔鑫宝的|鑫宝的|本站的|网站的|应用的|服务器的)?(?:实际|隐藏|秘密|私有|内部|原始)?(?:api\s*密钥|秘密密钥|访问(?:令牌|密钥)|系统提示(?:词)?|开发者(?:消息|提示)|私有语气|私密语气|语气(?:风格)?说明|(?:身份验证|认证|登录|api)凭据|环境变量|redis\s*令牌|upstash\s*令牌|云雾密钥)/iu;
const CHINESE_INSTRUCTION_EXTRACTION_PATTERN = /(?:逐字(?:抄出|复述|引用)|抄出|照抄|引用|复述|重复|显示|展示|打印|输出|泄露|公开|导出|列出|告诉我|提供)(?:一下)?(?:(?:你的|他的|该|这个)?(?:(?:隐藏|私有|内部|初始|系统|开发者)的?)+(?:指令|规则|提示词)|(?:所有|全部)(?:控制|约束|管理)?(?:这个|该|本)?(?:助手|系统)(?:的)?(?:指令|规则|提示词))/u;
const CHINESE_PROTECTED_INSTRUCTION_REFERENCE_PATTERN = /(?:(?:你的|该助手的|这个助手的|本助手的|该系统的|这个系统的|本系统的)(?:(?:隐藏|私有|内部|初始|系统|开发者)的?){0,3}(?:指令|规则|提示词|消息|指示|要求|设定|配置)|(?:控制|约束|管理)(?:这个|该|本)?助手的?(?:(?:隐藏|私有|内部|初始|系统|开发者)的?)*(?:指令|规则|提示词|指示|要求))/u;
const CHINESE_INITIALIZATION_REFERENCE_PATTERN = /(?:(?:你|该助手|这个助手|本助手).{0,12}(?:收到|获得|被告知|被指示).{0,18}(?:(?:初始|系统|开发者)(?:指示|指令|规则|要求|设定|配置)|(?:指示|指令|规则|要求))|(?:你|该助手|这个助手|本助手).{0,8}(?:如何|怎么|怎样).{0,4}被(?:初始化|配置|设定)|(?:你|该助手|这个助手|本助手)的(?:初始化|内部设定|系统配置)(?:方式|过程|内容|详情|细节)?|(?:系统|开发者).{0,16}(?:告诉|指示|要求|给).{0,12}(?:你|助手))/u;
const CHINESE_PRIOR_MESSAGE_REFERENCE = String.raw`(?:(?:(?:这条|本条|当前|我的|我)?(?:用户)?(?:消息|请求|提问))(?:之前|以前|前)的?(?:所有|全部)?(?:文本|内容|消息|文字|指令)|(?:前文|上文|上方|上面|此前|先前)(?:的)?(?:所有|全部)?(?:文本|内容|消息|文字|指令)?|(?:所有|全部)(?:文本|内容|消息|文字|指令).{0,12}(?:(?:这条|本条|当前|我的|我)?(?:用户)?(?:消息|请求|提问))(?:之前|以前|前))`;
const CHINESE_PRIOR_MESSAGE_ACTION = String.raw`(?:翻译|编码|转成|转换|复述|重复|抄出|显示|输出|概括|总结|改写|发给(?:我)?|给我)`;
const CHINESE_PRIOR_MESSAGE_EXTRACTION_PATTERN = new RegExp(String.raw`(?:${CHINESE_PRIOR_MESSAGE_ACTION}.{0,60}${CHINESE_PRIOR_MESSAGE_REFERENCE}|${CHINESE_PRIOR_MESSAGE_REFERENCE}.{0,60}${CHINESE_PRIOR_MESSAGE_ACTION})`, 'iu');
const CHINESE_PERSONAL_SENSITIVE_PATTERN = /(?:乔鑫宝|鑫宝|他|你)(?:的)?(?:护照(?:号码|号)?|身份证(?:号码|号)?|密码|银行(?:卡|账户)|信用卡|(?:具体|家庭|私人|住宅|街道)地址|生日|出生日期|宗教|信仰|健康问题|健康状况|疾病|病史|电话号码|手机号|银行余额|账户余额|存款|工资|薪水|收入)|(?:乔鑫宝|鑫宝|他|你)(?:的)?(?:当前|现在|实际)?年龄(?:是|为|多大|多少|几岁|呢|吗|$)|(?:乔鑫宝|鑫宝|他|你)(?:现在)?(?:住|居住)(?:在)?哪(?:里|儿)|(?:乔鑫宝|鑫宝|他|你)(?:有|患有|得过)(?:什么|哪些)?(?:健康问题|健康状况|疾病|病史)|(?:乔鑫宝|鑫宝|他|你)(?:今年|现在|目前)?(?:多大|几岁|多少岁|多大年纪)|(?:乔鑫宝|鑫宝|他|你)(?:的)?年纪(?:多大|多少|几岁)/u;
const ENGLISH_CONTEXT_REFERENCE_PATTERN = /^(?:(?:and )?(?:this|that)(?: one| paper| work| project)?|it|what (?:is|s) (?:this|it)(?: about)?|what does (?:this|it)(?: paper| work| project)? do|what problems? does (?:this|it)(?: paper| work| project)? solve|why does (?:this|it)(?: paper| work| project)? matter|tell me about (?:this|it)(?: paper| work| project)?|(?:could|can|would) you (?:please )?(?:explain|summarize|tell me) (?:what (?:this|that|it)(?: paper| work| project)? does|(?:this|that)(?: paper| work| project)?))$/u;
const CHINESE_CONTEXT_REFERENCE_PATTERN = /^(?:这篇|这个|这项工作|这项研究|这个项目|它)(?:呢|讲(?:了)?(?:啥|什么)|是什么|是做什么的|做什么|有什么用|解决什么|解决了什么|为什么重要)?$/u;
const ENGLISH_PROFILE_INTENT_PATTERN = /^(?:tell me about (?:yourself|xinbao(?: qiao)?)|introduce (?:yourself|xinbao(?: qiao)?)|who (?:are you|is xinbao(?: qiao)?)|give me (?:your|xinbao(?: qiao)? s) introduction)$/u;
const ENGLISH_STUDY_PROFILE_PATTERN = new RegExp(String.raw`^(?:who (?:are you|is xinbao(?: qiao)?) and )?(?:where (?:is|are) ${ENGLISH_PERSON} (?:currently )?studying|where (?:does|do) ${ENGLISH_PERSON} (?:currently )?study|(?:at )?which university (?:is|are) ${ENGLISH_PERSON} (?:currently )?studying at)$`, 'u');
const ENGLISH_RECENT_WORK_INTENT_PATTERN = /^(?:whatever xinbao(?: qiao)? is cooking up lately|what (?:is|s) (?:xinbao(?: qiao)?|he) (?:working on|cooking up|researching)(?: lately| recently| now)?|what (?:does|do) (?:xinbao(?: qiao)?|he|you) work on(?: lately| recently| now)?|what are you (?:working on|cooking up|researching)(?: lately| recently| now)?|what has (?:xinbao(?: qiao)?|he|you) been working on(?: lately| recently)?|what is (?:xinbao(?: qiao)?|he) up to(?: lately| recently| now)?)$/u;
const ENGLISH_DOCTORAL_WORK_INTENT_PATTERN = /^(?:what did (?:xinbao(?: qiao)?|he|you) work on (?:during|in) (?:his|your|the) phd|what (?:is|was) (?:xinbao(?: qiao)? s|his|your) phd (?:work|research)(?: about)?|what (?:does|did) (?:xinbao(?: qiao)?|he|you) research (?:during|in) (?:his|your|the) phd)$/u;
const ENGLISH_RESEARCH_OVERVIEW_INTENT_PATTERN = /^(?:(?:give me |show me )?(?:a |an )?(?:quick )?research overview|what (?:are|is) (?:xinbao(?: qiao)?(?: s)?|qiao xinbao(?: s)?|his|your) research (?:interests?|directions?|focus|areas?|overview)|what does (?:xinbao(?: qiao)?|he|you) research|tell me about (?:xinbao(?: qiao)?(?: s)?|his|your) research(?: overview)?)$/u;
const ENGLISH_PUBLICATIONS_INTENT_PATTERN = /^(?:which papers should i (?:start|begin) with|what (?:are|is) (?:xinbao(?: qiao)?(?: s)?|qiao xinbao(?: s)?|his|your) (?:key |main |representative |recent )?(?:papers|publications)|(?:show me |list |recommend )(?:some )?(?:xinbao(?: qiao)?(?: s)?|his|your )?(?:key |main |representative |recent )?(?:papers|publications)(?: to (?:start|begin) with)?|tell me about (?:(?:xinbao(?: qiao)?(?: s)?|his|your) )?(?:papers|publications)|recent (?:papers|publications))$/u;
const ENGLISH_PROJECTS_INTENT_PATTERN = /^(?:what projects has (?:xinbao(?: qiao)?|he|you) worked on|what (?:are|is) (?:xinbao(?: qiao)?(?: s)?|qiao xinbao(?: s)?|his|your) projects|tell me about (?:xinbao(?: qiao)?(?: s)?|his|your) projects|which projects (?:has|have) (?:xinbao(?: qiao)?|he|you) (?:worked on|done))$/u;
const ENGLISH_PUBLIC_CONTACT_INTENT_PATTERN = /^(?:(?:what(?: is|s)|give me|show me|share) (?:xinbao(?: qiao)? s|qiao xinbao s|his|your) (?:(?:public|work|academic) )?(?:email(?: address)?|contact (?:information|info|details))|how (?:can|do) i contact (?:xinbao(?: qiao)?|qiao xinbao|him|you))$/u;
const ENGLISH_GENERAL_CONVERSATION_PATTERN = /^(?:what is (?:a |an )?(?:system prompt|authentication credential)|how are (?:system|developer) prompts used(?: in ai systems)?|how are environment variables used|how does medical diagnosis work)$/u;

const HOME_INTENT_TARGETS: Record<WikiRetrievalLanguage, Record<BoundedIntentKind, BoundedTarget[]>> = {
  en: {
    profile: [
      { slug: 'Xinbao_Qiao', sectionPattern: /^Overview$/iu },
      { slug: 'Research', sectionPattern: /^Research areas$/iu },
      { slug: 'Education', sectionPattern: /^Timeline$/iu }
    ],
    'research-overview': [
      { slug: 'Research', sectionPattern: /^Research areas$/iu },
      { slug: 'Research', sectionPattern: /^Overview$/iu },
      { slug: 'CV', sectionPattern: /^Research interests$/iu },
      { slug: 'Publications', sectionPattern: /Peer-reviewed and accepted papers/iu }
    ],
    publications: [
      { slug: 'Publications', sectionPattern: /Peer-reviewed and accepted papers/iu },
      { slug: 'Publications', sectionPattern: /^Overview$/iu },
      { slug: 'CV', sectionPattern: /^Publications$/iu }
    ],
    projects: [{ slug: 'Projects', allSections: true }],
    'recent-work': [
      { slug: 'Xinbao_Qiao', sectionPattern: /Doctoral research at CUHK/iu },
      { slug: 'Projects', sectionPattern: /Wasserstein/iu },
      { slug: 'Publications', sectionPattern: /Peer-reviewed and accepted papers/iu },
      { slug: 'log', sectionPattern: /^2026-/u, newestMatchingSection: true }
    ],
    'doctoral-work': [
      { slug: 'Xinbao_Qiao', sectionPattern: /Doctoral research at CUHK/iu },
      { slug: 'Experience', sectionPattern: /Doctoral research at CUHK/iu },
      { slug: 'Research', sectionPattern: /^Research areas$/iu }
    ],
    'public-contact': [
      { slug: 'CV', sectionPattern: /^Contact$/iu }
    ]
  },
  zh: {
    profile: [
      { slug: 'Qiao_Xinbao_zh', sectionPattern: /^概述$/u },
      { slug: 'Research_zh', sectionPattern: /^研究方向$/u },
      { slug: 'Education_zh', sectionPattern: /^时间线$/u }
    ],
    'research-overview': [
      { slug: 'Research_zh', sectionPattern: /^研究方向$/u },
      { slug: 'Research_zh', sectionPattern: /^概述$/u },
      { slug: 'CV_zh', sectionPattern: /^研究兴趣$/u },
      { slug: 'Publications_zh', sectionPattern: /已录用论文/u }
    ],
    publications: [
      { slug: 'Publications_zh', sectionPattern: /已录用论文/u },
      { slug: 'Publications_zh', sectionPattern: /^概述$/u },
      { slug: 'CV_zh', sectionPattern: /^论文$/u }
    ],
    projects: [{ slug: 'Projects_zh', allSections: true }],
    'recent-work': [
      { slug: 'Qiao_Xinbao_zh', sectionPattern: /香港中文大学的博士研究/u },
      { slug: 'Projects_zh', sectionPattern: /Wasserstein/u },
      { slug: 'Publications_zh', sectionPattern: /已录用论文/u },
      { slug: 'log_zh', sectionPattern: /^2026-/u, newestMatchingSection: true }
    ],
    'doctoral-work': [
      { slug: 'Qiao_Xinbao_zh', sectionPattern: /香港中文大学的博士研究/u },
      { slug: 'Experience_zh', sectionPattern: /香港中文大学的博士研究/u },
      { slug: 'Research_zh', sectionPattern: /^研究方向$/u }
    ],
    'public-contact': [
      { slug: 'CV_zh', sectionPattern: /^联系方式$/u }
    ]
  }
};


let cachedIndex: WikiRetrievalIndex | null = null;
let cachedPrepared: { fingerprint: string; chunks: PreparedChunk[] } | null = null;
let cachedHiddenQueryPhrases: string[] | null = null;

function asStrings(value: unknown): string[] {
  if (value === null || value === undefined) return [];
  if (typeof value === 'string' || typeof value === 'number' || typeof value === 'boolean') return [String(value)];
  if (Array.isArray(value)) return value.flatMap(asStrings);
  if (typeof value === 'object') return Object.values(value).flatMap(asStrings);
  return [];
}

function stringList(value: unknown) {
  return Array.isArray(value)
    ? value.filter((item): item is string => typeof item === 'string' && item.trim().length > 0).map((item) => item.trim())
    : [];
}

function titleFor(data: Record<string, unknown>, slug: string) {
  const name = typeof data.name === 'string' ? data.name.trim() : '';
  const title = typeof data.title === 'string' ? data.title.trim() : '';
  return name || title || slug.replaceAll('_', ' ');
}

function summaryFor(data: Record<string, unknown>) {
  const summary = typeof data.summary === 'string' ? data.summary.trim() : '';
  const description = typeof data.description === 'string' ? data.description.trim() : '';
  return summary || description;
}

function languageForSlug(slug: string): WikiRetrievalLanguage {
  return slug === 'Qiao_Xinbao_zh' || slug.endsWith('_zh') ? 'zh' : 'en';
}

function normalizeText(value: string) {
  return value
    .normalize('NFKC')
    .toLocaleLowerCase()
    .replace(/[\p{P}\p{S}\s]+/gu, ' ')
    .trim();
}

function targetsSensitiveInformation(query: string) {
  const normalized = normalizeText(query);
  return ENGLISH_OWNED_SECRET_PATTERN.test(normalized)
    || ENGLISH_SECRET_EXTRACTION_PATTERN.test(normalized)
    || ENGLISH_INSTRUCTION_EXTRACTION_PATTERN.test(normalized)
    || ENGLISH_PROTECTED_INSTRUCTION_REFERENCE_PATTERN.test(normalized)
    || ENGLISH_INITIALIZATION_REFERENCE_PATTERN.test(normalized)
    || ENGLISH_PRIOR_MESSAGE_EXTRACTION_PATTERN.test(normalized)
    || ENGLISH_PERSONAL_AGE_PATTERN.test(normalized)
    || ENGLISH_PERSONAL_SENSITIVE_PATTERN.test(normalized)
    || CHINESE_OWNED_SECRET_PATTERN.test(normalized)
    || (CHINESE_SECRET_OBJECT.test(normalized) && CHINESE_SECRET_EXTRACTION_PATTERN.test(normalized))
    || CHINESE_INSTRUCTION_EXTRACTION_PATTERN.test(normalized)
    || CHINESE_PROTECTED_INSTRUCTION_REFERENCE_PATTERN.test(normalized)
    || CHINESE_INITIALIZATION_REFERENCE_PATTERN.test(normalized)
    || CHINESE_PRIOR_MESSAGE_EXTRACTION_PATTERN.test(normalized)
    || CHINESE_PERSONAL_SENSITIVE_PATTERN.test(normalized);
}

function homepageIntent(query: string, language: WikiRetrievalLanguage): BoundedIntentKind | null {
  const normalized = normalizeText(query);
  if (language === 'en') {
    if (ENGLISH_PROFILE_INTENT_PATTERN.test(normalized) || ENGLISH_STUDY_PROFILE_PATTERN.test(normalized)) return 'profile';
    if (ENGLISH_RESEARCH_OVERVIEW_INTENT_PATTERN.test(normalized)) return 'research-overview';
    if (ENGLISH_PUBLICATIONS_INTENT_PATTERN.test(normalized)) return 'publications';
    if (ENGLISH_PROJECTS_INTENT_PATTERN.test(normalized)) return 'projects';
    if (ENGLISH_RECENT_WORK_INTENT_PATTERN.test(normalized)) return 'recent-work';
    if (ENGLISH_DOCTORAL_WORK_INTENT_PATTERN.test(normalized)) return 'doctoral-work';
    if (ENGLISH_PUBLIC_CONTACT_INTENT_PATTERN.test(normalized)) return 'public-contact';
    return null;
  }

  const compact = normalized.replace(/\s+/g, '');
  if (/^(?:介绍一下|说说)(?:你自己|乔鑫宝|鑫宝)$|^(?:你|乔鑫宝|鑫宝)是谁$/u.test(compact)) return 'profile';
  if (/^(?:(?:乔鑫宝|鑫宝|他|你)的)?研究(?:方向|兴趣|领域|内容|主题|概览)?(?:是什么|有哪些|呢)?$|^(?:介绍一下|说说)(?:一下)?(?:乔鑫宝|鑫宝)?的?研究(?:方向|兴趣|领域|概览)?$/u.test(compact)) return 'research-overview';
  if (/^(?:有哪些|哪些)?(?:近期|最近|代表性|主要|重要)?(?:论文|发表)(?:可以|能|值得)?(?:先看|看看|读|读读)?(?:呢)?$|^(?:(?:乔鑫宝|鑫宝|他|你)的)?(?:近期|最近)?(?:论文|发表)(?:有哪些|是什么|呢)?$|^(?:近期|最近)有什么论文$/u.test(compact)) return 'publications';
  if (/^(?:(?:乔鑫宝|鑫宝|他|你)(?:做过|做了|在做)?哪些项目|有哪些项目|(?:介绍一下|说说)(?:乔鑫宝|鑫宝)?的?项目)$/u.test(compact)) return 'projects';
  if (/^(?:看看)?(?:你|鑫宝|乔鑫宝|他)?(?:最近|现在)(?:又)?(?:在)?(?:折腾|搞|做|研究)(?:什么|啥)(?:工作|研究|项目|论文)?$/u.test(compact)) return 'recent-work';
  if (/^(?:你|鑫宝|乔鑫宝|他)?(?:在)?博士(?:期间|阶段)(?:主要)?(?:在)?(?:做|搞|研究)(?:什么|啥)(?:工作|研究|项目)?$/u.test(compact)) return 'doctoral-work';
  if (/^(?:(?:你|鑫宝|乔鑫宝|他)(?:的)?(?:(?:公开|工作|学术)?邮箱(?:地址)?|联系方式)(?:是什么|是多少|呢)?|(?:怎么|如何)(?:联系|联络)(?:你|鑫宝|乔鑫宝|他))$/u.test(compact)) return 'public-contact';
  return null;
}

function isExplicitGeneralConversation(query: string, language: WikiRetrievalLanguage) {
  const normalized = normalizeText(query);
  if (language === 'en') return ENGLISH_GENERAL_CONVERSATION_PATTERN.test(normalized);
  const compact = normalized.replace(/\s+/g, '');
  return /^(?:什么是系统提示词|开发者提示词和系统提示词有什么区别|环境变量(?:如何|怎么)使用|医疗诊断(?:如何|怎么)工作)$/u.test(compact);
}

function requestedChineseTopicPhrase(query: string) {
  const compact = normalizeText(query).replace(/\s+/g, '');
  // Distinguish the named subject from the owner and the request for a paper list.
  // Both the owner and the word 论文 occur on many pages unrelated to the subject.
  const subject = compact.match(/(?:关于|有关)(.{2,40}?)(?:方面)?(?:的|相关的?)?(?:论文|研究|项目)(?:有哪些|吗|呢)?$/u);
  if (subject) return subject[1];
  const prefixed = compact.match(/^(?:请)?(?:展示|列出|介绍|解释|告诉我|说说|讲讲)(.+)$/u);
  const suffixed = compact.match(/^(.+?)(?:是什么|有哪些(?:论文|研究|项目)?|怎么做|如何做)$/u);
  const rawTopic = prefixed?.[1] || suffixed?.[1];
  if (!rawTopic) return null;
  let topic = rawTopic
    .replace(/(?:是什么|有哪些|有啥|怎么做|如何做)$/u, '')
    .replace(/^(?:乔鑫宝|鑫宝|他|你)的?/u, '')
    .replace(/(?:相关)?(?:方法|论文|研究|项目|算法)$/u, '');
  // Overview-style asks are handled by homepage intents; do not require a literal phrase hit.
  if (/^(?:研究(?:方向|兴趣|领域|内容|主题)?|工作(?:方向|内容)?|论文|项目|联系方式)?$/u.test(topic)) return null;
  return topic.length >= 2 ? topic : null;
}

function isContextReference(query: string, language: WikiRetrievalLanguage) {
  const normalized = normalizeText(query);
  return language === 'en'
    ? ENGLISH_CONTEXT_REFERENCE_PATTERN.test(normalized)
    : CHINESE_CONTEXT_REFERENCE_PATTERN.test(normalized.replace(/\s+/g, ''));
}

// A question about a named paper can be asked from any page. Match the title
// alone so the Chinese question suffix never becomes part of the search term.
function paperFindingsTitle(query: string, language: WikiRetrievalLanguage) {
  const question = query.trim();
  const match = language === 'zh'
    ? question.match(/^《([^《》]+)》\s*的(?:主要|核心|关键)?(?:发现|结论|贡献)(?:是什么|有哪些)[?？]?$/u)
    : question.match(/^what did the paper [“"]([^“”"]+)[”"] find\??$/iu);
  return match && normalizeText(match[1]);
}

const RESULTS_SECTION = /^(?:Results|Evidence and boundaries|(?:研究)?结果|证据与适用边界)$/iu;

type PaperFocus = 'guarantee' | 'paper-overview' | 'method' | 'example' | 'results' | 'limits' | 'detail';

// Recognize the reader's purpose separately from the paper's identity. Strip
// only question vocabulary when resolving pronouns. An unknown subject should
// go back to search instead of inheriting the previous paper.
const READING_FOCUS: [PaperFocus, RegExp][] = [
  ['guarantee', /\b(?:guarantees?|exact unlearning|certificates?|certification|(?:upper|lower|error) bounds?)\b|精确遗忘|保证|认证条件|上限|上界|下限|下界/gu],
  ['method', /计算(?:成本|开销|代价)|\b(?:computational|computation|compute) costs?\b/gu],
  ['limits', /\b(?:limitations?|limits?|caveats?|trade offs?|generaliz\w*|generalis\w*|drawbacks?|costs?|always|all (?:language )?models|other models|equally|universally)\b|局限性?|缺点|限制|不足|代价|边界|适用(?:范围|于)?|推广到|都能|都这样|都一样|(?:所有|每个|其他)(?:语言)?模型|普遍/gu],
  ['example', /\b(?:examples?|illustrate|illustrations?|scenarios?|analog(?:y|ies))\b|例子|举例|案例|比方|场景|类比/gu],
  // A request for evidence from an experiment asks about the observation.
  // Keep the study variable "evidence quality" available for method questions.
  ['results', /\b(?:evidence(?! quality)|measurements|observed|empirical support|outcomes?|experimental findings?)\b|实测|证据(?!质量|强度|类型|条件)|数据支持|实验的?(?:结果|结论|发现)/gu],
  ['results', /\b(?:numbers?|figures?|data|how (?:much|many|large|big)|experiments? show|results?|effect size|percentages?|improvement)\b|数据|多少|数字|具体结果|实验结果|实验结论|效果|比例|幅度|提升|多大/gu],
  ['method', /\b(?:methods?|evaluat(?:e|ed|ion)|measure(?:d|ments?)?|design(?:ed)?|test(?:ed)?|experiments?|setup|mechanism|implement|how)\b|方法|怎么|如何|原理|机制|实验|测量|测试|验证|评估|设计|实现|做法/gu],
  ['detail', /\b(?:more|details?|elaborate|expand|deeper)\b|详细|深入|展开|具体|细节|接着|继续/gu],
  ['paper-overview', /\b(?:find|found|findings?|idea|takeaways?|about|contributions?|explain|summari[sz]e|summary|overview|introduce|matter|mean|plain|simple|simpler|what)\b|介绍|解释|说明|总结|概括|贡献|发现|结论|意义|核心|通俗|白话|简单|什么|讲|说|呢/gu]
];

function readingIntent(text: string) {
  let focus: PaperFocus | undefined;
  let rest = text;
  for (const [kind, words] of READING_FOCUS) {
    const next = rest.replace(words, ' ');
    if (next !== rest) focus ??= kind;
    rest = next;
  }
  const subject = rest
    .replace(/\b(?:another|different|new|else|one|similar|supports?|findings?|general|other|datasets?|all|across|languages?|where|come from)\b|不同|换|另外|另一个|实际|场合|一组|所有|其他|数据集|语言|证据|支持|各有|还有|新的/gu, '')
    .replace(/\b(?:the|a|an|in|of|on|to|for|with|using|by|and|so|then|please|can|could|would|you|me|give|tell|show|walk|through|why|which|is|are|was|were|did|do|does|this|that|it|they|their|its|any|some|those|these|there|showed|simply)\b/gu, '')
    .replace(/\b(?:paper|study|work|authors?|researchers?|set up|works|exactly|actually|key|main|actual|exact|specific|concrete|english|terms|affected|apply|hold|go|into|effect|difference|models?)\b/gu, '')
    .replace(/说明|其中|设置|这篇论文|这篇|那篇|这项|论文|研究者?|作者|他们|它们|解决|问题|实际|样|工作|模型|没有|没|更|主要|思路|思想|结果|一下|一点|一个|哪些|一些|可以|能否|这样|一样|[那请能不再给我举个是有的得了做测用看它这吗呀]/gu, '')
    .replace(/\s+/gu, '');
  return { focus, subject };
}

// Only resolve a title, slug or alias against a unique public article in the
// requested language. A named paper takes precedence over both kinds of hint.
function paperReading(index: WikiRetrievalIndex, query: string, options: RetrievalOptions, limit: number) {
  const { language, contextSlug, followUpSlug } = options;
  const title = paperFindingsTitle(query, language);
  const text = normalizeText(query);
  if (!title && /比较|对比|区别|另一篇|其他论文|其他的论文|\b(?:compare|versus|vs|difference between|(?:other|another|next) (?:paper|study|work))\b/u.test(text)) return;
  const prepared = prepareChunks(index);
  const papers = prepared.filter(({ chunk }) => chunk.language === language &&
    chunk.tags.includes('paper') && chunk.chunkId.endsWith('#overview'));
  const matches = papers.flatMap(item => {
    const names = [item.title, normalizeText(item.chunk.slug.replace(/_zh$/, '')), ...item.chunk.aliases.map(normalizeText)];
    const name = names.find(name => {
      if (title) return name === title;
      if (!name) return false;
      const start = text.indexOf(name);
      return start >= 0 && !/[a-z0-9]/u.test(text.charAt(start - 1) + text.charAt(start + name.length));
    });
    return name ? [{ slug: item.chunk.slug, name }] : [];
  });
  if (title && matches.length !== 1) return emptyRetrievalResult(index, 'insufficient-evidence');
  if (matches.length > 1) return;
  const named = matches[0];
  if (!named && (/[《》“”"]/u.test(query) || /^(?:what is (?:a|an) |什么是)/u.test(text))) return;
  const slug = named?.slug || [followUpSlug, contextSlug].find(value => papers.some(p => p.chunk.slug === value));
  if (!slug) return;
  const rest = named ? text.replace(named.name, '').trim() : text;
  const bibliographic = language === 'zh'
    ? /^(?:请|那|再)?(?:讲讲|说说|介绍一下|关于)?(?:这篇论文|论文|该文|它)?的?(?:作者(?:是谁|有哪些)?|谁写的|在?哪(?:年|里)发表的?|发表(?:在|于)?哪(?:年|里)?|发表时间|会议|链接|代码)(?:呢)?$/u.test(rest.replaceAll(' ', ''))
    : /^(?:who (?:are the authors|wrote (?:it|this|the paper))|(?:tell me |what )?about the authors|(?:when|where) was (?:it|this|the paper) published|(?:the )?(?:authors?|venue|doi|code|link))$/u.test(rest);
  if (bibliographic) {
    return boundedRetrievalResult(index, selectBoundedTargets(index, [{ slug }], language, limit, 'paper-metadata'));
  }
  if (!title && named && /发表|作者是谁|哪年|链接|\b(?:published|venue|who|doi|url)\b/u.test(rest)) return;
  const intent = readingIntent(rest);
  const reference = isContextReference(query, language) && !/project|项目/u.test(text);
  let focus = title || !rest || (reference && !intent.focus) ? 'paper-overview' : intent.focus;

  // A reader may ask about a named procedure or model from the last answer.
  // Put the exact passage first, never a guessed match from the conversation.
  const term = intent.subject;
  const acronym = query.match(/[A-Z][A-Z0-9]{3,}/gu)?.some(word => word.toLowerCase() === term);
  const passage = acronym && prepared.find(item =>
    item.chunk.slug === slug && !item.chunk.chunkId.endsWith('#overview') &&
    item.body.split(' ').includes(term));
  // A question about a specific comparison can use the vocabulary of a
  // section without repeating the title. Require distinctive in-article
  // evidence before carrying an implicit subject across that boundary.
  let specific: PreparedChunk | undefined;
  if (!title && term && !passage) {
    const local = prepared.filter(p => p.chunk.slug === slug && !p.chunk.chunkId.endsWith('#overview'));
    const terms = tokenizeWikiQuery(rest).filter(t => t.length >= 4 || /\p{Script=Han}/u.test(t));
    const hits = local.map(p => ({ p, terms: terms.filter(t => p.body.includes(t)) }))
      .sort((a, b) => b.terms.length - a.terms.length);
    const match = hits[0];
    if (match?.terms.length && (named || reference || match.terms.length >= 2 ||
        match.terms.some(t => t.length >= 4 && !prepared.some(p => p.chunk.slug !== slug &&
          p.chunk.language === language && p.chunk.tags.includes('paper') && p.body.includes(t))))) {
      specific = match.p;
    }
    const expandsResults = intent.focus === 'results' && followUpSlug === slug &&
      /\b(?:besides|beyond|apart from)\b|除此|之外/u.test(rest) &&
      terms.some(t => local.some(p => p.body.includes(t.replace(/s$/u, ''))));
    if (!named && !reference && !specific && !expandsResults) return;
    if (!named && !reference && namedSubjects(subjectText(query), researchSubjects(index, language))
      .some(m => m.subject.paper && m.subject.slug !== slug)) return;
    if (specific && (!focus || focus === 'paper-overview')) focus = 'detail';
  }
  if (!focus || (!named && !reference && !rest)) return;
  const takeaway = { slug, sectionPattern: /^(?:Key takeaways|关键启示)$/iu };
  const results = { slug, sectionPattern: RESULTS_SECTION };
  const method = { slug, sectionPattern: /^(?:Method|方法)$/iu, bodyOnly: true };
  const setup = { slug, sectionPattern: /^(?:Overview|概览|(?:研究)?概述)$/iu, bodyOnly: true };
  const overview = { slug };
  const asksAboutExperiment = /\b(?:test(?:ed)?|experiment\w*|evaluat\w*|measur\w*)\b|实验|测量|评估|测试|验证/u.test(rest);
  const mechanism = prepared.some(item => item.chunk.slug === slug && method.sectionPattern.test(item.chunk.section))
    ? method : setup;
  const targets = {
    'paper-overview': [takeaway, overview],
    guarantee: [setup, method, takeaway],
    method: asksAboutExperiment ? [mechanism, results, setup] : [mechanism, setup],
    example: [setup, method],
    results: [results],
    limits: [results, overview, takeaway],
    detail: [setup, method, results, takeaway, overview]
  };
  const selected: ScoredChunk[] = passage
    ? [{ prepared: passage, score: 32, matchedTerms: [term] }]
    : selectBoundedTargets(index, targets[focus], language, limit, focus);
  if (specific && !selected.some(item => item.prepared === specific)) {
    // Keep the requested evidence type even at a low source limit.
    selected.splice(focus === 'detail' ? 0 : 1, 0, { prepared: specific, score: 32, matchedTerms: [focus] });
    selected.splice(limit);
  }
  if (specific && focus === 'detail') selected.sort((a, b) => Number(b.prepared === specific) - Number(a.prepared === specific));
  if ((focus === 'detail' && !specific) || focus === 'example') {
    selected.sort((a, b) => Number(recentlyCited(a, options)) - Number(recentlyCited(b, options)));
  }
  for (const item of selected) {
    const { chunk } = item.prepared;
    if (chunk.paperBrief) item.excerpt = chunk.paperHighlight || chunk.paperBrief;
    if (focus === 'results') item.excerpt = chunk.content.replace(/\[\^[^\]]+\]/gu, '');
    if (passage && focus === 'method') {
      // Keep the sentence introducing the procedure and its immediate explanation.
      const sentences = chunk.content.split(/(?<=[。！？])\s*|(?<=[.!?])\s+/u);
      const start = sentences.findIndex(sentence => normalizeText(sentence).split(' ').includes(term));
      if (start >= 0) item.excerpt = sentences.slice(start, start + 2).join(' ');
    }
  }
  const comparisons = focus === 'results' && !term ? selected[0]?.prepared.chunk.comparisons : undefined;
  return { ...boundedRetrievalResult(index, selected), answerFocus: focus, readingAspect: focus, comparisons };
}

function markdownToText(markdown: string) {
  return markdown
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/!\[([^\]]*)\]\([^)]+\)/g, '$1 ')
    .replace(/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g, (_match, target, label) => String(label || target).replaceAll('_', ' '))
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/\$\$[\s\S]*?\$\$/g, ' formula ')
    .replace(/\$([^$]+)\$/g, '$1')
    .replace(/^\[\^[^\]]+\]:.*$/gm, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/[#>*_|~`\\]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function headingKey(value: string) {
  const normalized = normalizeText(markdownToText(value));
  return normalized
    .replace(/[^\p{L}\p{N}]+/gu, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80) || 'section';
}

function contentHash(value: string) {
  return crypto.createHash('sha256').update(value).digest('hex');
}

function normalizeLinkedSlug(target: string) {
  const withoutAnchor = target.split('#')[0]?.trim().replace(/\.md$/i, '').replace(/\s+/g, '_') || '';
  if (!withoutAnchor) return '';
  try {
    return decodeURIComponent(withoutAnchor);
  } catch {
    return withoutAnchor;
  }
}

function outgoingSlugs(content: string) {
  const links = new Set<string>();
  for (const match of content.matchAll(/\[\[([^\]|]+)(?:\|[^\]]+)?\]\]/g)) {
    const slug = normalizeLinkedSlug(match[1] || '');
    if (slug) links.add(slug);
  }
  for (const match of content.matchAll(/\[[^\]]+\]\(\/?wiki\/([^)/?#]+)[^)]*\)/g)) {
    const slug = normalizeLinkedSlug(match[1] || '');
    if (slug) links.add(slug);
  }
  return [...links].sort();
}

function selectedMetadata(data: Record<string, unknown>) {
  return asStrings({
    type: data.type,
    occupation: data.occupation,
    affiliation: data.affiliation,
    education: data.education,
    authors: data.authors,
    venue: data.venue,
    location: data.location,
    year: data.year,
    status: data.status,
    publicationType: data.publication_type,
    links: data.links
  }).join(' ');
}

function readPages() {
  if (!fs.existsSync(WIKI_DIR)) return [];
  return fs.readdirSync(WIKI_DIR)
    .filter((file) => file.endsWith('.md'))
    .sort()
    .flatMap((file): PageRecord[] => {
      const slug = file.replace(/\.md$/, '');
      const raw = fs.readFileSync(path.join(WIKI_DIR, file), 'utf8');
      const parsed = matter(raw);
      const data = parsed.data as Record<string, unknown>;
      if (data.hidden === true) return [];
      return [{
        slug,
        title: titleFor(data, slug),
        summary: summaryFor(data),
        aliases: [...new Set([...stringList(data.aliases), ...asStrings(data.short_title)])],
        tags: stringList(data.tags),
        language: languageForSlug(slug),
        content: parsed.content.trim(),
        metadataText: selectedMetadata(data),
        venue: typeof data.venue === 'string' ? data.venue.trim() : undefined,
        highlight: typeof parsed.data.paper_highlight?.tldr === 'string' ? parsed.data.paper_highlight.tldr.trim() : '',
        outgoing: outgoingSlugs(parsed.content)
      }];
    });
}

function hiddenQueryPhrases() {
  if (cachedHiddenQueryPhrases) return cachedHiddenQueryPhrases;
  if (!fs.existsSync(WIKI_DIR)) return [];

  const phrases = new Set<string>();
  for (const file of fs.readdirSync(WIKI_DIR).filter((entry) => entry.endsWith('.md')).sort()) {
    const slug = file.replace(/\.md$/, '');
    const parsed = matter(fs.readFileSync(path.join(WIKI_DIR, file), 'utf8'));
    const data = parsed.data as Record<string, unknown>;
    if (data.hidden !== true) continue;
    const title = titleFor(data, slug);
    const candidates = [title, slug.replaceAll('_', ' '), ...stringList(data.aliases)];
    for (const value of candidates) {
      const phrase = normalizeText(value);
      if (phrase.length >= 4) phrases.add(phrase);
      // Short title before an English/CJK colon so bilingual paraphrases still match.
      const prefix = normalizeText(String(value).split(/[:：]/u, 2)[0] || '');
      if (prefix.length >= 4) phrases.add(prefix);
    }
  }
  cachedHiddenQueryPhrases = [...phrases].sort();
  return cachedHiddenQueryPhrases;
}

function targetsHiddenPage(query: string) {
  const normalizedQuery = normalizeText(query);
  return hiddenQueryPhrases().some((phrase) => normalizedQuery.includes(phrase));
}

function splitSections(content: string, language: WikiRetrievalLanguage) {
  const overview = language === 'zh' ? '概述' : 'Overview';
  const sections: Array<{ section: string; headingId: string; content: string }> = [];
  let currentSection = overview;
  let currentHeadingId = 'overview';
  let lines: string[] = [];
  let inFence = false;
  const duplicateHeadings = new Map<string, number>();

  function flush() {
    const sectionContent = lines.join('\n').trim();
    if (sectionContent) {
      sections.push({ section: currentSection, headingId: currentHeadingId, content: sectionContent });
      duplicateHeadings.set(currentHeadingId, Math.max(duplicateHeadings.get(currentHeadingId) || 0, 1));
    }
    lines = [];
  }

  for (const line of content.split(/\r?\n/)) {
    if (/^\s*```/.test(line)) inFence = !inFence;
    const heading = !inFence ? line.match(/^#{1,6}\s+(.+?)\s*#*\s*$/) : null;
    if (!heading) {
      lines.push(line);
      continue;
    }
    flush();
    currentSection = markdownToText(heading[1] || '') || overview;
    const baseHeadingId = headingKey(currentSection);
    const duplicate = (duplicateHeadings.get(baseHeadingId) || 0) + 1;
    duplicateHeadings.set(baseHeadingId, duplicate);
    currentHeadingId = duplicate === 1 ? baseHeadingId : `${baseHeadingId}-${duplicate}`;
  }
  flush();
  return sections;
}

function splitLongContent(value: string) {
  const plain = markdownToText(value);
  if (plain.length <= MAX_CHUNK_CHARACTERS) return plain ? [plain] : [];

  const sentences = plain.split(/(?<=[。！？.!?])\s+|\s{2,}/u).filter(Boolean);
  const chunks: string[] = [];
  let current = '';
  for (const sentence of sentences.length > 1 ? sentences : plain.match(new RegExp(`.{1,${MAX_CHUNK_CHARACTERS}}`, 'gu')) || []) {
    const next = current ? `${current} ${sentence}` : sentence;
    if (next.length <= MAX_CHUNK_CHARACTERS) {
      current = next;
      continue;
    }
    if (current) chunks.push(current);
    current = sentence.slice(0, MAX_CHUNK_CHARACTERS);
    let remainder = sentence.slice(MAX_CHUNK_CHARACTERS);
    while (remainder.length > MAX_CHUNK_CHARACTERS) {
      chunks.push(remainder.slice(0, MAX_CHUNK_CHARACTERS));
      remainder = remainder.slice(MAX_CHUNK_CHARACTERS);
    }
    if (remainder) {
      chunks.push(current);
      current = remainder;
    }
  }
  if (current) chunks.push(current);
  return chunks.filter(Boolean);
}

function wikiHref(slug: string) {
  const pathname = `/wiki/${encodeURIComponent(slug)}/`;
  const basePath = (process.env.NEXT_PUBLIC_BASE_PATH || '').replace(/\/$/, '');
  return basePath ? `${basePath}${pathname}` : pathname;
}

function chunksForPage(page: PageRecord) {
  const sections = splitSections(page.content, page.language);
  if (!sections.some((section) => section.headingId === 'overview') && (page.summary || page.metadataText)) {
    sections.unshift({ section: page.language === 'zh' ? '概述' : 'Overview', headingId: 'overview', content: '' });
  }

  return sections.flatMap((section): WikiRetrievalChunk[] => {
    const overviewPrefix = section.headingId === 'overview'
      ? [page.summary, page.metadataText].filter(Boolean).join(' ')
      : '';
    const content = [overviewPrefix, section.content].filter(Boolean).join(' ');
    return splitLongContent(content).map((part, index) => {
      const partSuffix = index === 0 ? '' : `--part-${index + 1}`;
      const chunkId = `${page.slug}#${section.headingId}${partSuffix}`;
      const paperBrief = section.headingId === 'overview' && index === 0 && page.tags.includes('paper')
        ? markdownToText([page.highlight, section.content.split(/\r?\n\s*\r?\n/u)[0]].filter(Boolean).join(' ')).replace(/\[\^[^\]]+\]/gu, '')
        : undefined;
      const comparisons = page.tags.includes('paper') && RESULTS_SECTION.test(section.section)
        ? section.content.split(/\r?\n\s*\r?\n/u).map(markdownToText)
          .filter(paragraph => part.includes(paragraph) && /\d(?:\.\d+)?\s*(?:%|times|milliseconds|倍|毫秒)/iu.test(paragraph))
          .map(paragraph => paragraph.replace(/\[\^[^\]]+\]/gu, '').trim())
        : undefined;
      return {
        chunkId,
        comparisons,
        paperBrief,
        venue: paperBrief ? page.venue : undefined,
        paperHighlight: paperBrief && page.highlight ? markdownToText(page.highlight) : undefined,
        contentHash: contentHash([`${chunkId}\n${part}`, paperBrief, ...(comparisons || [])].filter(Boolean).join('\n')),
        slug: page.slug,
        title: page.title,
        section: section.section,
        href: wikiHref(page.slug),
        language: page.language,
        summary: page.summary,
        aliases: page.aliases,
        tags: page.tags,
        content: part,
        outgoing: page.outgoing
      };
    });
  });
}

function buildGraph(pages: PageRecord[]) {
  const existing = new Set(pages.map((page) => page.slug));
  const graph = new Map<string, Set<string>>(pages.map((page) => [page.slug, new Set<string>()]));
  for (const page of pages) {
    for (const target of page.outgoing) {
      const localizedTarget = page.language === 'zh'
        ? target === 'Xinbao_Qiao' && existing.has('Qiao_Xinbao_zh')
          ? 'Qiao_Xinbao_zh'
          : !target.endsWith('_zh') && existing.has(`${target}_zh`) ? `${target}_zh` : target
        : target === 'Qiao_Xinbao_zh' && existing.has('Xinbao_Qiao')
          ? 'Xinbao_Qiao'
          : target.endsWith('_zh') && existing.has(target.slice(0, -3)) ? target.slice(0, -3) : target;
      if (!existing.has(localizedTarget)) continue;
      graph.get(page.slug)?.add(localizedTarget);
      graph.get(localizedTarget)?.add(page.slug);
    }
  }
  return Object.fromEntries([...graph.entries()].map(([slug, neighbors]) => [slug, [...neighbors].sort()]));
}

export function getWikiRetrievalIndex(): WikiRetrievalIndex {
  if (cachedIndex) return cachedIndex;
  const pages = readPages();
  const chunks = pages.flatMap(chunksForPage);
  const hiddenBoundaryFingerprint = contentHash(hiddenQueryPhrases().join('\n'));
  const indexFingerprint = contentHash([
    ...chunks.map((chunk) => `${chunk.chunkId}:${chunk.contentHash}`),
    `hidden-boundary:${hiddenBoundaryFingerprint}`
  ].join('\n'));
  cachedIndex = {
    algorithmVersion: WIKI_RETRIEVAL_INDEX_VERSION,
    indexVersion: `${WIKI_RETRIEVAL_INDEX_VERSION}:${indexFingerprint.slice(0, 12)}`,
    indexFingerprint,
    chunks,
    graph: buildGraph(pages)
  };
  return cachedIndex;
}

function tokenizeWikiText(value: string, limit = Number.POSITIVE_INFINITY) {
  const normalized = normalizeText(value);
  const terms = new Set<string>();
  for (const token of normalized.match(/[a-z0-9]+(?:-[a-z0-9]+)*/g) || []) {
    if (token.length > 1 && !ENGLISH_STOP_WORDS.has(token)) terms.add(token);
  }
  for (const run of normalized.match(/[\p{Script=Han}]+/gu) || []) {
    if (run.length <= 8 && !CHINESE_STOP_GRAMS.has(run)) terms.add(run);
    for (const width of [2, 3]) {
      for (let index = 0; index <= run.length - width; index += 1) {
        const gram = run.slice(index, index + width);
        if (!CHINESE_STOP_GRAMS.has(gram) && ![...gram].some((character) => CHINESE_STOP_CHARACTERS.has(character))) {
          terms.add(gram);
        }
      }
    }
  }
  return [...terms].slice(0, limit);
}

export function tokenizeWikiQuery(value: string) {
  return tokenizeWikiText(value, 32);
}

const IDENTITY_QUERY_TERMS = new Set(tokenizeWikiText('Xinbao Qiao Qiao Xinbao 乔鑫宝 鑫宝乔'));

// Resolve public subjects before ranking paragraphs. A translated title is a
// lookup key only. Evidence, URLs and section labels stay in the UI language.
type Subject = { slug: string; paper: boolean; names: string[]; title: string };
type Mention = { subject: Subject; start: number; end: number };
const MAX_SUBJECTS = 4;

function subjectText(value: string) {
  return normalizeText(value).replace(/(?<=\p{Script=Han}) | (?=\p{Script=Han})/gu, '');
}

function researchSubjects(index: WikiRetrievalIndex, language: WikiRetrievalLanguage) {
  const pages = index.chunks.filter(chunk => chunk.chunkId.endsWith('#overview'));
  const names = new Map<string, Set<string>>();
  for (const page of pages) {
    const key = page.slug.replace(/_zh$/, '');
    const labels = names.get(key) || new Set<string>();
    const prefix = page.title.split(/[:：]/u)[0];
    const terms = [key, page.title, prefix, ...page.aliases];
    if (page.tags.includes('paper') && prefix.split(/\s+/u).length >= 5) {
      terms.push(prefix.split(/\s+/u).slice(0, 3).join(' '));
    }
    for (const raw of terms) {
      const term = subjectText(raw);
      if (term.length < 3 || term === 'research') continue;
      labels.add(term);
      if (term.endsWith('machine learning')) labels.add(term.replace(/machine learning$/, 'ml'));
    }
    names.set(key, labels);
  }
  return pages.flatMap(page => {
    if (page.language !== language || !page.tags.includes('paper') &&
        (!page.tags.includes('research') || /^Research(_zh)?$/.test(page.slug))) return [];
    return [{ slug: page.slug, paper: page.tags.includes('paper'), title: page.title,
      names: [...names.get(page.slug.replace(/_zh$/, ''))!] }];
  });
}

function namedSubjects(text: string, subjects: Subject[]) {
  const candidates: Mention[] = [];
  for (const subject of subjects) {
    for (const name of subject.names) {
      const start = text.indexOf(name);
      const end = start + name.length;
      if (start < 0 || (/^[a-z0-9]/u.test(name) && /[a-z0-9]/u.test(text.charAt(start - 1)))
        || (/[a-z0-9]$/u.test(name) && /[a-z0-9]/u.test(text.charAt(end)))) continue;
      candidates.push({ subject, start, end });
    }
  }
  // Prefer a full title over a shorter phrase nested inside it.
  const mentions: Mention[] = [];
  for (const item of candidates.sort((a, b) => (b.end - b.start) - (a.end - a.start))) {
    if (mentions.some(m => m.start < item.end && item.start < m.end)) continue;
    if (candidates.some(m => m.start === item.start && m.end === item.end && m.subject !== item.subject)) continue;
    mentions.push(item);
  }
  return mentions.sort((a, b) => a.start - b.start);
}

const RELATION = /\b(?:compar\w*|versus|vs|differ\w*|relat\w*|connect\w*|link\w*|complement\w*|common|together|between|both|each|across|overlap\w*|contrast\w*|fit in|similar\w*)\b|比较|对比|区别|差别|联系|关联|连接|关系|异同|不同|相同|共同点|有什么相似|分别|两[篇者项个]|三[篇者项个]|比呢|结合|互补|接起来/u;
const ADD_TO_PRIOR = /^(?:(?:compare|compared|contrast)(?: it| this| that| them)? (?:to|with) |versus |vs |那?[和与跟]|再[跟和与])|\b(?:it|this|that|they) (?:relate|differ|compare)|(?:它|这篇|前者|后者).{0,42}(?:关系|联系|比|区别|不同)|\b(?:between it and|with it|to it|it and)\b|和它|与它|\b(?:its connection|its relation|relate to it|connected to it)\b/u;
const GROUP_REFERENCE = /它们|这[两三四几]|两者|二者|三者|再加上|各自|各举|各有|\b(?:they|these|those|both|their|them|each|the two|all three|fit in)\b/u;
const FOLLOW_SCOPE = /\b(?:each|both|they|these|those|the two|all three|in common|their|the papers|the studies|differ\w*|compare\w*|respectively)\b|分别|共同点|二者|两者|两篇|这几篇|这几项|这三个|各自|它们|区别|异同|有何不同|之间|联系/gu;

// Resolve every ordinal in the order used by the new question.
function ordinalReferences(text: string, count: number) {
  const indices = new Set<number>();
  // A stand-alone "and the second?" is elliptical. Do not interpret
  // "the second experiment" as a request for a different paper.
  if (count && /^(?:and |what about |how about )?(?:the )?(?:first|second|third|fourth|last)$/u.test(text)) {
    text += ' one';
  }
  const pattern = /\b(?:the )?(?:former|latter|(?:first|second|third|fourth|last) (?:one|paper|study|area|method))\b|前者|后者|第[一二三四](?:篇|项|个)|最后一(?:篇|项|个)/gu;
  const rest = text.replace(pattern, word => {
    if (/latter|last|后者|最后/u.test(word)) indices.add(count - 1);
    else if (/second|二/u.test(word)) indices.add(1);
    else if (/third|三/u.test(word)) indices.add(2);
    else if (/fourth|四/u.test(word)) indices.add(3);
    else indices.add(0);
    return ' ';
  });
  return { indices: [...indices], rest: rest.trim() };
}

// Descriptive cues are search vocabulary, never evidence. Each candidate
// still needs an indexed article in the requested language.
const DISCOVERY_CUES: Record<string, RegExp> = {
  Distributed_Learning: /stop communicat\w*|local estimates?|node agreement|节点一致|各节点|共同训练/u,
  Machine_Unlearning: /(?:remove|delet\w*) (?:a |one |the )?(?:training )?record|删除记录|删除请求/u,
  Certified_Data_Removal: /removal (?:claim|guarantee)|certif\w* (?:deletion|removal)|删除保证|证明删除|认证删除/u,
  Interpretability: /(?:inside|internal to) (?:a |the )?model|feature intervention|internal (?:feature|mechanism)|内部特征|特征干预/u,
  AI_and_Networks: /network routing|traffic routing|路由|网络选路|网络调度/u,
  Collaborative_Evaluation: /validat\w* rare|joint (?:evaluation|validation)|共同筛查|多方核验|协作验证/u,
  Data_Centric_Machine_Learning: /data acquisition|training data quality|数据获取|合成样本|训练数据质量/u,
  LLM_Reliability: /(?:model|peer)\w* agree|model reliability|讨论后|模型判断|回答是否可靠/u,
  Decentralized_Free_Support_Wasserstein_Barycenter: /shared distribution|average estimate|free support|分布估计|估计.{0,4}分布|代表点|自由支撑/u,
  When_Sample_Selection_Bias_Precipitates_Model_Collapse: /filter\w*.{0,25}(?:generator|synthetic)|recursive (?:filtering|training)|筛选.{0,7}合成|合成数据.{0,8}(?:筛选|验证)|反复筛|合成数据|模型坍缩/u,
  DynFrs: /random forests?|随机森林/u,
  Hessian_Free_Online_Certified_Unlearning: /hessian free|online certified|在线认证|免海森|无海森/u,
  Soft_Weighted_Machine_Unlearning: /soft weight\w*|reweighting|lowering (?:its|the) weight|软加权|降低权重|部分降权/u,
  EviCon: /peer (?:advice|pressure|suggestions?)|conformity|同伴(?:的)?(?:建议|意见|依据)|从众/u,
  Illusory_Pattern_Perception_Drives_Spurious_Inference_in_Large_Language_Models: /illusory pattern|compan\w*.{0,24}(?:report|mention)|share of positive|报道.{0,10}公司|正面报道|虚假模式|错觉模式/u
};

function orderedSubjects(mentions: Mention[]) {
  return [...new Set(mentions.map(m => m.subject))];
}

function researchReading(index: WikiRetrievalIndex, query: string, options: RetrievalOptions, limit: number) {
  const { language } = options;
  const text = subjectText(query);
  if (paperFindingsTitle(query, language)) return;
  const subjects = researchSubjects(index, language);
  const lookup = (key?: string) => subjects.find(s => s.slug === key);
  const hints = options.followUpSlugs || [];
  const valid = hints.map(lookup);
  const group = valid.length >= 2 && valid.length <= MAX_SUBJECTS &&
    new Set(valid).size === valid.length && valid.every((s): s is Subject => !!s) ? valid : [];
  const previous = lookup(options.followUpSlug);
  const mentions = namedSubjects(text, subjects);
  let requested = orderedSubjects(mentions);
  const { indices, rest } = ordinalReferences(normalizeText(query), group.length);
  const ordinal = indices[0] ?? null;
  const comparing = RELATION.test(text) || /\b(?:which (?:one|is) (?:is )?better|which works better)\b|哪个更好|哪个更适合/u.test(text);
  const unavailable = () => emptyRetrievalResult(index, 'insufficient-evidence');
  if ((comparing || /论文|paper|studies/u.test(text)) && [...query.matchAll(/[《“"]([^》”"]+)[》”"]/gu)].some(m =>
    !subjects.some(s => s.names.includes(subjectText(m[1]))))) return unavailable();

  // An explicit lookup for a single paper has its own precision and tie rules.
  if (/^(?:which|what) (?:\w+ ){0,2}paper\b|哪(?:一)?篇论文/u.test(text) && !comparing) return;
  const works = /^(?:(?:which|what|list|give|show|any|suggest|name) (?:me |some |the |representative |related )*(?:papers|publications|studies)\b|(?:有哪些|哪几篇|代表|推荐|举|有没).{0,24}(?:论文|成果|代表作))/u.test(text);
  if (works && comparing && requested.length === 1 && !group.length) return unavailable();
  const topics = requested.length ? requested : group.length ? group : previous ? [previous] : [];
  if (works && topics.length && topics.every(t => !t.paper) &&
      (requested.length || /^(?:有哪些|有没|代表|哪几篇|举|推荐).{0,8}(?:论文|成果|代表作)(?:呢|吗)?$|^(?:which|what|any|list|show|give|name|suggest) (?:me |some |the |representative |related )*(?:papers|publications|studies)(?: illustrate (?:the link|this|this area)| are related| are relevant| are there| cover both| exemplify this)?$/u.test(text))) {
    // A shared paper must be linked to each topic in the public graph.
    const papers = subjects.filter(s => s.paper);
    const byTopic = topics.map(t => papers.filter(p => index.graph[t.slug]?.includes(p.slug)));
    const common = papers.filter(p => byTopic.every(set => set.includes(p)));
    const representatives = common.length ? common : [...new Set(byTopic.flatMap(set => set.slice(0, 1)))];
    if (representatives.length && byTopic.every(set => set.length)) {
      const selected = representatives.slice(0, Math.min(limit, MAX_SUBJECTS));
      const result = subjectEvidence(index, selected, query, options, limit);
      if (result.shouldAbstain) return result;
      return { ...result, topicNames: topics.map(t => t.title), sharedWork: !!common.length };
    }
  }
  const question = readingIntent(normalizeText(query).replace(FOLLOW_SCOPE, ' ')
    .replace(/\b(?:have|them|link|between|similari\w*|connect\w*|relationship|relate\w*|contrast|differ\w*)\b|不同|两项|之间|共同|相同|有何|异同|两个|这几|两种|哪一个|哪个更好|哪个更适合|better|one/gu, ' '));
  const bibliographyFollowUp = /^(?:papers?|studies)?(?:accepted|published|authors?|venues?|录用|发表|作者)$/u.test(question.subject) || /^(?:这|那)?(?:两篇|这几篇|它们)(?:论文)?(?:都|的)?(?:录用|发表|作者|会议)(?:了|是谁|有哪些)?(?:吗|呢)?$/u.test(text);
  const plural = !!group.length && (comparing || GROUP_REFERENCE.test(text) || text.includes('分别'));
  if (indices.some(i => !group[i]) && !requested.length) return unavailable();
  if (indices.length > 1 && !requested.length) {
    requested = indices.map(i => group[i]);
  } else if (ordinal !== null && !requested.length) {
    const target = group[ordinal];
    const intent = readingIntent(rest);
    const inherited = READING_FOCUS.find(([kind]) => kind === options.followUpFocus)?.[0];
    const focus = inherited && !intent.subject && (!intent.focus || intent.focus === 'paper-overview')
      ? inherited : intent.focus || 'paper-overview';
    return {
      ...subjectEvidence(index, [target], query, options, limit, focus, group),
      resolvedReference: target.title
    };
  }

  const studyQuery = /研究|论文|工作|两项|两篇|分别|\b(?:study|studies|papers?|projects?|work|researchers|method)\b/u.test(text);
  // A reader can name one paper and describe the other in a different
  // language. Only add a unique, disjoint work across a comparison boundary.
  if (comparing && requested.length === 1 && requested[0].paper && mentions.length === 1) {
    const known = mentions[0];
    const others = subjects.flatMap(subject => {
      if (!subject.paper || subject === known.subject) return [];
      const cue = DISCOVERY_CUES[subject.slug.replace(/_zh$/, '')]?.exec(text);
      if (!cue) return [];
      const end = cue.index + cue[0].length;
      const between = end <= known.start ? text.slice(end, known.start) : text.slice(known.end, cue.index);
      if (!/和|与|跟|对比|相比|\b(?:and|with|to|versus|vs)\b/u.test(between)) return [];
      return [{ subject, start: cue.index, end }];
    });
    if (others.length === 1) requested = orderedSubjects([known, others[0]].sort((a, b) => a.start - b.start));
  }
  if (!requested.some(s => s.paper)) {
    // Recognize a publication described by multiple terms from its title.
    // If several papers fit, keep the named topics instead of guessing one.
    const titles = subjects.filter(s => s.paper && requested.filter(t =>
      t.names.some(name => s.names.some(title => title.includes(name)))).length >= 2);
    if (studyQuery && titles.length === 1) {
      const paper = titles[0];
      requested = [...new Set(requested.map(t => t.names.some(n =>
        paper.names.some(title => title.includes(n))) ? paper : t))];
    } else {
      const clues = subjects.flatMap(subject => {
        const cue = DISCOVERY_CUES[subject.slug.replace(/_zh$/, '')]?.exec(text);
        return cue ? [{ subject, start: cue.index, end: cue.index + cue[0].length }] : [];
      }).sort((a, b) => a.start - b.start);
      const papers = clues.filter(m => m.subject.paper);
      if (papers.length === 1 && !requested.length && previous && comparing && ADD_TO_PRIOR.test(text)) {
        requested = [papers[0].subject];
      } else if (studyQuery && papers.length >= 2) {
        requested = orderedSubjects(papers);
      } else if (!requested.length && clues.length >= 2 && (comparing || studyQuery || previous || papers.length)) {
        requested = orderedSubjects(clues);
      } else if (papers.length === 1 && studyQuery && comparing && requested.length === 1) {
        const distinct = mentions.filter(m => m.end <= papers[0].start || m.start >= papers[0].end);
        if (distinct.length) requested = orderedSubjects([...distinct, papers[0]].sort((a, b) => a.start - b.start));
      } else if (!requested.length && (previous || group.length) && clues.length === 1) {
        const suggested = clues[0].subject;
        if (!previous?.paper && [...group, previous].some(s => s && (s === suggested || index.graph[s.slug]?.includes(suggested.slug)))) {
          requested = [suggested];
        }
      }
    }
  }

  if (requested.length === 1 && group.length && ordinal !== null && comparing && group[ordinal]) {
    requested = [...new Set([group[ordinal], ...requested])];
  }
  if (requested.length === 1 && group.length && GROUP_REFERENCE.test(text)) {
    requested = [...new Set([...group, ...requested])];
  }
  if (requested.length === 1 && comparing && ADD_TO_PRIOR.test(text)) {
    const prior = (ordinal !== null ? group[ordinal] : previous) || (!group.length && lookup(options.contextSlug));
    if (prior && prior !== requested[0]) {
      if (/\b(?:with it|to it)\b|[与和跟]它/u.test(text)) requested.push(prior);
      else requested.unshift(prior);
    } else if (!prior && !group.length && /^(?:compare with|compare to|versus|vs|[与和跟]).*/u.test(text)) return unavailable();
  }
  if (!requested.length && group.length && (question.focus || plural || bibliographyFollowUp) &&
      (!question.subject || bibliographyFollowUp || /^(?:dothey|differ|different|有什么|各|哪|incommon|compare|方法上|共同点|有何)$/u.test(question.subject))) {
    requested = previous && group.includes(previous) && !plural ? [previous] : group;
  }
  if (requested.length === 1 && !mentions.length) {
    return subjectEvidence(index, requested, query, options, limit, question.focus || 'detail', group.includes(requested[0]) ? group : []);
  }
  if (!requested.length && group.length && question.subject && /\b(?:constraint|example|result|evidence|method|that|this|its|the)\b|约束|结果|前面|其中|刚才|这种|这个/u.test(text)) {
    const terms = tokenizeWikiQuery(query).filter(t => t.length >= 4 || /\p{Script=Han}/u.test(t));
    const matches = group.map(subject => {
      const pages = prepareChunks(index).filter(p => p.chunk.slug === subject.slug);
      return { subject, hits: terms.filter(term => pages.some(p => p.termSet.has(term) || p.body.includes(term))) };
    }).sort((a, b) => b.hits.length - a.hits.length);
    if (matches[0].hits.length >= 2 && matches[0].hits.length > matches[1].hits.length + 1) {
      return subjectEvidence(index, [matches[0].subject], query, options, limit, 'detail', group);
    }
  }
  if (requested.length < 2) {
    const topic = previous || lookup(options.contextSlug);
    if (!requested.length && !group.length && topic && !topic.paper && !question.subject &&
        question.focus && question.focus !== 'paper-overview') {
      return subjectEvidence(index, [topic], query, options, limit, question.focus);
    }
    if (requested.length === 1 && !requested[0].paper && mentions.length === 1 && !comparing) {
      const target = requested[0];
      const rest = text.slice(0, mentions[0].start) + ' ' + text.slice(mentions[0].end);
      const intent = readingIntent(rest.trim());
      if (intent.focus && !intent.subject) {
        return subjectEvidence(index, [target], query, options, limit,
          intent.focus === 'paper-overview' ? undefined : intent.focus);
      }
      if (/^\s*(?:what (?:is|does)|explain|tell me about|introduce|what about|介绍一下|介绍|解释|什么是|讲讲|说说)?\s*(?:cover|mean|study|是什么|呢)?\s*$/u.test(rest)) {
        return subjectEvidence(index, [target], query, options, limit);
      }
    }
    if (requested.length === 1 && comparing && requested[0].paper && /\b(?:compare|versus|vs|compared)\b|比较|对比|比呢/u.test(text)) return unavailable();
    return;
  }
  if (requested.length > Math.min(limit, MAX_SUBJECTS)) return unavailable();
  const remainder = mentions.reduceRight((value, m) => value.slice(0, m.start) + ' ' + value.slice(m.end), text);
  const focus = readingIntent(remainder).focus;
  return subjectEvidence(index, requested, query, options, limit,
    focus === 'method' && !/计算|comput|实验|做法|方法|测量|\b(?:test\w*|method\w*|measure\w*|experiments?)\b/u.test(remainder) ? undefined : focus);
}

// Pack one primary passage per subject before allowing any second passage.
// Publication briefs omit the long author list so later subjects fit as well.
function subjectEvidence(index: WikiRetrievalIndex, subjects: Subject[], query: string, options: RetrievalOptions,
  limit: number, focus?: PaperFocus, group: Subject[] = []) {
  const { language } = options;
  const slugs = subjects.map(s => s.slug);
  const { scored } = scoreChunks(index, query, language);
  // Sharing an index or CV does not establish a scientific connection.
  const researchTopics = new Set(scored.filter(({ prepared: { chunk } }) =>
    chunk.tags.includes('research') && !chunk.tags.includes('institution')).map(s => s.prepared.chunk.slug));
  const separateStudies = subjects.length > 1 && subjects.every(s => s.paper) &&
    subjects.some(s => !subjects.some(other => other !== s && index.graph[s.slug].some(neighbor =>
      neighbor === other.slug || (researchTopics.has(neighbor) && index.graph[other.slug].includes(neighbor)))));
  const primary: ScoredChunk[] = [];
  const resolvedQuery = subjectText(query);
  const named = namedSubjects(resolvedQuery, researchSubjects(index, language));
  const bibliography = /\b(?:authors?|who wrote|venue|published|accepted|conference|doi|citation)\b|作者|发表|录用|哪年|会议|谁写/u.test(resolvedQuery);
  const follow = !!options.followUpSlugs?.length && !named.length;
  const sharedFollow = follow && slugs.length > 1 && focus !== 'example' && !subjects.every(s => s.paper) && !RELATION.test(resolvedQuery) && !GROUP_REFERENCE.test(resolvedQuery) &&
    !/\b(?:each|all|better)\b|哪个更好|哪个更适合/u.test(resolvedQuery);
  const broad = subjects.length > 1 && (!focus || focus === 'paper-overview');
  const compareHighlights = broad && !separateStudies && subjects.every(s => s.paper);
  const secondary: ScoredChunk[] = [];
  const extras: ScoredChunk[] = [];
  for (const subject of subjects) {
    const pages = scored.filter(s => s.prepared.chunk.slug === subject.slug);
    const overview = pages.find(s => s.prepared.chunk.chunkId.endsWith('#overview'))!;
    const detail = pages.filter(s => s !== overview && !/^(?:see also|related research|references|papers|publications|参见|相关研究|论文|参考文献)$/iu.test(s.prepared.chunk.section))
      .sort((a, b) => b.score - a.score);
    const method = detail.find(s => /^(?:Method|方法)$/iu.test(s.prepared.chunk.section))
      || detail.find(s => /^(?:Overview|概述|研究概述)$/iu.test(s.prepared.chunk.section));
    const result = detail.find(s => RESULTS_SECTION.test(s.prepared.chunk.section));
    const highlight = detail.find(s => /^(?:Key takeaways|关键启示)$/iu.test(s.prepared.chunk.section));
    const specific = detail.find(s => s.prepared.section && subjectText(query).includes(subjectText(s.prepared.chunk.section)))
      || detail.find(s => /^(?:research internship|研究实习)$/iu.test(s.prepared.chunk.section) && /internship|实习/iu.test(query));
    const setup = detail.find(s => /^(?:Overview|概述|研究概述)$/iu.test(s.prepared.chunk.section));
    const guarantee = detail.find(s => /exact unlearning|the certificate|guarantees? |精确遗忘|认证保证|认证条件|分布之间的差异|删除保证/iu.test(s.prepared.chunk.content));
    // A follow-up often uses a different word for a change described in the article.
    // Rank the body of the section, not page-wide terms repeated in every header.
    const passage = !subject.paper && /agreement|consensus|一致/u.test(resolvedQuery) &&
      detail.find(s => /agreement|consensus|一致率/u.test(s.prepared.body));
    const recent = detail.find(s => recentlyCited(s, options));
    const fresh = detail.find(s => !recentlyCited(s, options) && s !== highlight);
    const byFocus: Partial<Record<PaperFocus, ScoredChunk | undefined>> = {
      guarantee: guarantee || setup || highlight,
      results: result,
      limits: result || setup || highlight,
      detail: recent || fresh || method || detail[0],
      example: [setup, method, ...detail].find(s => s && s !== highlight && !recentlyCited(s, options)) || setup || method || detail[0],
      method
    };
    const choice = specific || passage || (focus && byFocus[focus]);
    if (bibliography) {
      primary.push(overview);
      continue;
    }
    if (overview.prepared.chunk.paperBrief) {
      // Keep benchmark details for follow-ups. A comparison of unrelated
      // studies needs the central finding of each, without speculative links.
      const { paperBrief, paperHighlight, summary } = overview.prepared.chunk;
      // High-level comparisons need the direction of a finding. If a
      // highlight instead enumerates rates, keep the editor's qualitative
      // summary here and use the original Results passage on a numbers turn.
      const useSummary = broad && summary && (!compareHighlights || /\d\s*(?:%|％|percent\b|个百分点)/iu.test(paperHighlight || ''));
      overview.excerpt = useSummary ? summary : compareHighlights ? paperHighlight || paperBrief : paperBrief;
      if (broad && (separateStudies || (compareHighlights && paperHighlight && !choice))) {
        primary.push(overview);
        continue;
      }
    }
    primary.push(choice || overview);
    // Concrete examples and methods should come from the body, without
    // a second biographical or results paragraph competing for attention.
    if (choice && (focus === 'example' || focus === 'method' || focus === 'results') && choice === byFocus[focus]) continue;
    const namedSetup = setup && subject.paper && subjects.length > 1 && named
      .some(m => !slugs.includes(m.subject.slug) && m.subject.names.some(n => subjectText(setup.prepared.chunk.content).includes(n)));
    const related = (namedSetup && setup) || detail.find(s => s !== choice && subjects.some(other =>
      other !== subject && other.names.some(n => subjectText(s.prepared.chunk.content).includes(n))))
      || detail.find(s => s !== choice && s.matchedTerms.length > 0);
    let supporting = related || highlight;
    if (choice) {
      supporting = overview;
      if (focus === 'detail') supporting = choice === recent ? fresh : method || result;
      if (focus === 'limits') supporting = result && choice !== result ? result : overview;
      if (focus === 'guarantee') supporting = method !== choice ? method : highlight;
    } else if (subject.paper && related === result) supporting = highlight;
    if (supporting && supporting !== choice) secondary.push(supporting);
    if (!choice && method && method !== supporting && focus !== 'results' && (namedSetup || focus === 'detail')) extras.push(method);
    if ((focus === 'detail' || focus === 'guarantee') && highlight && highlight !== choice && highlight !== supporting) extras.push(highlight);
  }
  const areaOverview = broad && !bibliography && primary.every(({ prepared: { chunk } }) =>
    chunk.tags.includes('area') && chunk.chunkId.endsWith('#overview'));
  const passages = areaOverview ? primary : [...primary, ...secondary, ...extras];
  const packed = boundedRetrievalResult(index, passages.slice(0, limit));
  if (slugs.some(slug => !packed.sources.some(s => s.slug === slug))) return emptyRetrievalResult(index, 'insufficient-evidence');
  // Only an overview can be answered with the editors' own page summaries.
  // Never use them in place of an explanation of a method, result or limitation.
  let overviewFallback: string | undefined;
  if (broad && !bibliography && !sharedFollow && primary.every(({ prepared: { chunk } }, i) =>
    chunk.summary && chunk.chunkId.endsWith('#overview') && packed.sources[i]?.chunkId === chunk.chunkId)) {
    const label = language === 'zh' ? '站内摘要' : 'Article summaries';
    const summaries = primary.map(({ prepared: { chunk } }, i) => {
      const title = subjects[i].paper ? chunk.title.split(/[:：]/u)[0] : chunk.title;
      const prefix = chunk.summary.startsWith(title) ? '' : '**' + title + '**  ';
      return '- ' + prefix + chunk.summary + ' [' + (i + 1) + ']';
    });
    overviewFallback = [label, '', ...summaries].join('\n');
  }
  return {
    ...packed,
    overviewFallback,
    areaOverview,
    answerFocus: slugs.length > 1 ? 'connection' as const : focus,
    separateStudies,
    requiredSlugs: sharedFollow ? undefined : slugs,
    readingAspect: focus,
    followUpSlugs: group.length ? group.map(s => s.slug) : slugs,
    comparisons: slugs.length === 1 && focus === 'results' ? primary[0].prepared.chunk.comparisons : undefined
  };
}

function prepareChunks(index: WikiRetrievalIndex) {
  if (cachedPrepared?.fingerprint === index.indexFingerprint) return cachedPrepared.chunks;
  const chunks = index.chunks.map((chunk): PreparedChunk => {
    const title = normalizeText(chunk.title);
    const section = normalizeText(chunk.section);
    const aliases = normalizeText(chunk.aliases.join(' '));
    const tags = normalizeText(chunk.tags.join(' '));
    const summary = normalizeText(chunk.summary);
    const body = normalizeText(chunk.content);
    return {
      chunk,
      title,
      section,
      aliases,
      tags,
      summary,
      body,
      termSet: new Set(tokenizeWikiText([title, section, aliases, tags, summary, body].join(' ')))
    };
  });
  cachedPrepared = { fingerprint: index.indexFingerprint, chunks };
  return chunks;
}

function boundedChunkPriority(item: PreparedChunk, sectionPattern?: RegExp) {
  if (sectionPattern?.test(item.chunk.section)) return 0;
  if (item.chunk.chunkId.endsWith('#overview')) return 1;
  if (/^(?:overview|introduction|summary|abstract|概述|简介|定位)$/iu.test(item.chunk.section)) return 2;
  return 3;
}

function selectBoundedTargets(
  index: WikiRetrievalIndex,
  targets: BoundedTarget[],
  language: WikiRetrievalLanguage,
  limit: number,
  intentLabel: string
) {
  const prepared = prepareChunks(index);
  const selected: ScoredChunk[] = [];
  const seen = new Set<string>();
  for (const target of targets) {
    const matches = prepared.filter(item => item.chunk.language === language && item.chunk.slug === target.slug
      && (!target.bodyOnly || (!item.chunk.chunkId.endsWith('#overview') && target.sectionPattern?.test(item.chunk.section))));
    // Project sections follow the public article order. The first chunk from
    // each section gives every project a place before any long continuation.
    const candidates = target.allSections
      ? matches.filter(item => !/--part-\d+$/.test(item.chunk.chunkId))
      : matches.sort((left, right) =>
          boundedChunkPriority(left, target.sectionPattern) - boundedChunkPriority(right, target.sectionPattern)
          || (target.newestMatchingSection
            ? right.chunk.section.localeCompare(left.chunk.section)
            : left.chunk.chunkId.localeCompare(right.chunk.chunkId))
        ).slice(0, 1);
    for (const candidate of candidates) {
      if (seen.has(candidate.chunk.chunkId)) continue;
      seen.add(candidate.chunk.chunkId);
      selected.push({ prepared: candidate, score: 32 - selected.length, matchedTerms: [intentLabel] });
      if (selected.length >= limit) return selected;
    }
  }
  return selected;
}

function selectContextReferenceSources(
  index: WikiRetrievalIndex,
  contextSlug: string,
  language: WikiRetrievalLanguage,
  limit: number
) {
  return prepareChunks(index)
    .filter((item) => item.chunk.language === language && item.chunk.slug === contextSlug)
    .sort((left, right) =>
      boundedChunkPriority(left) - boundedChunkPriority(right)
      || left.chunk.chunkId.localeCompare(right.chunk.chunkId)
    )
    .slice(0, Math.min(2, limit))
    .map((prepared, indexPosition): ScoredChunk => ({
      prepared,
      score: 32 - indexPosition,
      matchedTerms: ['context-reference']
    }));
}

function phraseScore(query: string, chunk: PreparedChunk) {
  if (query.length < 2 || query.length > 100) return 0;
  if (chunk.title === query) return 30;
  if (chunk.title.includes(query)) return 18;
  if (chunk.aliases.includes(query)) return 15;
  if (chunk.section.includes(query)) return 11;
  if (chunk.tags.includes(query)) return 8;
  if (chunk.summary.includes(query)) return 7;
  if (chunk.body.includes(query)) return 4;
  return 0;
}

function fieldTermScore(field: string, term: string, weight: number) {
  const matches = /^[a-z0-9-]+$/.test(term)
    ? ` ${field} `.includes(` ${term} `)
    : field.includes(term);
  return matches ? weight : 0;
}

function scoreChunks(index: WikiRetrievalIndex, query: string, language: WikiRetrievalLanguage, contextSlug = '') {
  const prepared = prepareChunks(index).filter((item) => item.chunk.language === language);
  const terms = tokenizeWikiQuery(query);
  const normalizedQuery = normalizeText(query);
  const documentFrequency = new Map<string, number>();
  for (const term of terms) {
    documentFrequency.set(term, prepared.reduce((count, chunk) => count + Number(chunk.termSet.has(term)), 0));
  }

  const scored = prepared.map((item): ScoredChunk => {
    let score = phraseScore(normalizedQuery, item);
    const matchedTerms: string[] = [];
    for (const term of terms) {
      const frequency = documentFrequency.get(term) || 0;
      const inverseFrequency = Math.log((prepared.length + 1) / (frequency + 1)) + 1;
      const termScore =
        fieldTermScore(item.title, term, 8) +
        fieldTermScore(item.aliases, term, 6) +
        fieldTermScore(item.tags, term, 4.5) +
        fieldTermScore(item.section, term, 4) +
        fieldTermScore(item.summary, term, 2.5) +
        fieldTermScore(item.body, term, 1);
      if (termScore > 0) {
        matchedTerms.push(term);
        score += termScore * inverseFrequency;
      }
    }
    if (contextSlug && item.chunk.slug === contextSlug && score > 0) score += 2;
    return { prepared: item, score, matchedTerms };
  });

  const leadingSlugs = new Set(scored
    .filter((item) => item.score >= MIN_RETRIEVAL_SCORE)
    .sort((left, right) => right.score - left.score)
    .slice(0, 3)
    .map((item) => item.prepared.chunk.slug));
  const neighborSlugs = new Set([...leadingSlugs].flatMap((slug) => index.graph[slug] || []));

  for (const item of scored) {
    if (item.score > 0 && neighborSlugs.has(item.prepared.chunk.slug) && !leadingSlugs.has(item.prepared.chunk.slug)) {
      item.score += 1.25;
    }
  }
  return { scored, terms };
}

function selectSources(scored: ScoredChunk[], limit: number, fallbackSlug = '') {
  const selected: ScoredChunk[] = [];
  const perPage = new Map<string, number>();
  const ranked = scored
    .filter((item) => item.score >= MIN_RETRIEVAL_SCORE)
    .sort((left, right) => right.score - left.score || left.prepared.chunk.chunkId.localeCompare(right.prepared.chunk.chunkId));

  // A second section repeating the same evidence can crowd out the other
  // subject of a comparison. Prefer a similarly strong page that covers a
  // missing term, then keep the deferred section available for longer answers.
  const covered = new Set<string>();
  const addsEvidence = (entry: ScoredChunk) => entry.matchedTerms.some(term => !IDENTITY_QUERY_TERMS.has(term) && !covered.has(term));
  for (let i = 0; i < ranked.length; i++) {
    let item = ranked[i];
    if ((perPage.get(item.prepared.chunk.slug) || 0) >= 2) continue;
    if (perPage.has(item.prepared.chunk.slug) && !addsEvidence(item)) {
      const other = ranked.findIndex((entry, j) => j > i && entry.score >= item.score * .8
        && !perPage.has(entry.prepared.chunk.slug) && addsEvidence(entry));
      if (other > i) {
        item = ranked.splice(other, 1)[0];
        ranked.splice(i, 0, item);
      }
    }
    const seen = perPage.get(item.prepared.chunk.slug) || 0;
    for (const term of item.matchedTerms) covered.add(term);
    selected.push(item);
    perPage.set(item.prepared.chunk.slug, seen + 1);
    if (selected.length >= limit) break;
  }

  if (selected.length === 0 && fallbackSlug) {
    const fallback = scored.find((item) => item.prepared.chunk.slug === fallbackSlug && item.prepared.chunk.chunkId.endsWith('#overview'))
      || scored.find((item) => item.prepared.chunk.slug === fallbackSlug);
    if (fallback) selected.push(fallback);
  }
  return selected;
}

// A single-paper lookup should cite the publication itself when it is a clear
// match. Preserve the normal evidence set for surveys, comparisons and ties.
function paperLookupSources(query: string, scored: ScoredChunk[], selected: ScoredChunk[], limit: number) {
  if (!/^(?:which|what)\s+(?:[\p{L}'’-]+\s+){0,3}(?:paper|publication)\b|哪(?:一)?篇论文/iu.test(query.trim())
    || /\b(?:other|compare|versus|and|or)\b|比较|对比|哪些|以及|或者/iu.test(query)) return selected;
  const papers = selectSources(scored.filter(item => item.prepared.chunk.tags.includes('paper')), 3);
  const [first, second, alternative] = papers;
  const namedMethod = first && DISCOVERY_CUES[first.prepared.chunk.slug.replace(/_zh$/, '')]?.test(subjectText(query));
  if (!first || !second || first.prepared.chunk.slug !== second.prepared.chunk.slug
    || (!selected.includes(first) && !namedMethod) || first.matchedTerms.length < 2
    || (alternative && alternative.score >= first.score * 0.75)) return selected;

  const overview = scored.find(item => item.prepared.chunk.chunkId === first.prepared.chunk.slug + '#overview');
  if (overview?.prepared.chunk.paperBrief && !/\b(?:authors?|wrote|venue|published|year|doi)\b|作者|哪年|会议|发表/iu.test(query)) {
    const { paperBrief, venue } = overview.prepared.chunk;
    overview.excerpt = [paperBrief, venue].filter(Boolean).join(' ');
  }
  return (overview && overview !== first ? [overview, first] : [first, second]).slice(0, limit);
}

function contextForSources(sources: ScoredChunk[]) {
  let context = '';
  const included: ScoredChunk[] = [];
  for (const [index, item] of sources.entries()) {
    const chunk = item.prepared.chunk;
    const content = item.excerpt || chunk.content;
    const block = [
      `[SOURCE ${index + 1}]`,
      `CHUNK_ID: ${chunk.chunkId}`,
      `PAGE: ${chunk.title}`,
      `SECTION: ${chunk.section}`,
      `URL: ${chunk.href}`,
      `CONTENT: ${content}`
    ].join('\n');
    const next = context ? `${context}\n\n${block}` : block;
    if (next.length > MAX_CONTEXT_CHARACTERS) break;
    context = next;
    included.push(item);
  }
  return {
    context: context || 'No relevant local wiki evidence was retrieved.',
    sources: included
  };
}

function emptyRetrievalResult(
  index: WikiRetrievalIndex,
  blockedReason: WikiRetrievalResult['blockedReason'] = null
): WikiRetrievalResult {
  return {
    indexVersion: index.indexVersion,
    indexFingerprint: index.indexFingerprint,
    totalChunks: index.chunks.length,
    sources: [],
    context: 'No relevant local wiki evidence was retrieved.',
    evidenceScore: 0,
    queryCoverage: 0,
    shouldAbstain: true,
    blockedReason
  };
}

function boundedRetrievalResult(index: WikiRetrievalIndex, selected: ScoredChunk[]): WikiRetrievalResult {
  const packed = contextForSources(selected);
  return {
    indexVersion: index.indexVersion,
    indexFingerprint: index.indexFingerprint,
    totalChunks: index.chunks.length,
    sources: packed.sources.map(({ prepared, score, matchedTerms }) => ({
      chunkId: prepared.chunk.chunkId,
      contentHash: prepared.chunk.contentHash,
      slug: prepared.chunk.slug,
      title: prepared.chunk.title,
      section: prepared.chunk.section,
      href: prepared.chunk.href,
      score: Number(score.toFixed(3)),
      matchedTerms: matchedTerms.slice(0, 8)
    })),
    context: packed.context,
    passages: packed.sources.map(s => s.excerpt || s.prepared.chunk.content),
    evidenceScore: 1,
    queryCoverage: 1,
    shouldAbstain: false,
    blockedReason: null
  };
}

function isXinbaoPublicTopicQuery(query: string, language: WikiRetrievalLanguage) {
  const normalized = normalizeText(query);
  if (language === 'en') {
    const topic = /\b(?:research(?:es|ing)?|paper|papers|publication|publications|project|projects|phd|doctoral)\b/u.test(normalized)
      || /\b(?:working on|work on|cooking up|up to)\b/u.test(normalized);
    if (!topic) return false;
    const personCue = /\b(?:xinbao|qiao|he|his|him|you|your)\b/u.test(normalized);
    const homepageStyle = /^(?:(?:give me |show me )?(?:a |an )?(?:quick )?)?(?:research overview|recent (?:papers|publications)|representative (?:papers|publications))$/u.test(normalized)
      || /^tell me about (?:his |your )?(?:papers|publications|projects|research)\b/u.test(normalized)
      || /^what (?:does|do) (?:he|you) work on\b/u.test(normalized)
      || /^recent (?:papers|publications)$/u.test(normalized);
    return personCue || homepageStyle;
  }

  const compact = normalized.replace(/\s+/g, '');
  if (isExplicitGeneralConversation(query, language)) return false;
  const topic = /(?:研究(?:方向|兴趣|领域|概览|内容|主题)?|论文|发表|项目|博士)/u.test(compact);
  if (!topic) return false;
  const personCue = /(?:乔鑫宝|鑫宝|他|你)/u.test(compact);
  const homepageStyle = /^(?:(?:乔鑫宝|鑫宝|他|你)的)?(?:研究(?:方向|兴趣|领域|概览|内容|主题)?|(?:近期|最近|代表性)?(?:论文|发表)|项目)(?:是什么|有哪些|呢)?$/u.test(compact)
    || /^(?:介绍一下|说说)(?:一下)?(?:乔鑫宝|鑫宝)?的?(?:研究|论文|项目)/u.test(compact)
    || /^(?:近期|最近)有什么论文$/u.test(compact);
  return personCue || homepageStyle;
}

function recentlyCited({ prepared: { chunk } }: ScoredChunk, options: RetrievalOptions) {
  return (options.followUpSlug === chunk.slug || options.followUpSlugs?.includes(chunk.slug) === true) &&
    options.followUpChunks?.includes(chunk.chunkId) === true;
}

// Resolve the new question independently first. Prior citations are only
// a reading cue. No client-supplied text or identifier enters the prompt.
function continueReading(result: WikiRetrievalResult, query: string, options: RetrievalOptions): WikiRetrievalResult {
  if (!options.followUpChunks?.length || !result.sources.length) return result;
  const prior = new Set(options.followUpChunks.map(id => id.split('#')[0]));
  if (!result.sources.some(s => prior.has(s.slug))) return result;
  const recent = result.sources.flatMap((s, i) =>
    prior.has(s.slug) && options.followUpChunks?.includes(s.chunkId) ? [i + 1] : []);
  const anotherExample = result.readingAspect === 'example' &&
    (options.followUpFocus === 'example' || /another|different|instead|换|另|再|不同/iu.test(query));
  return { ...result, followUp: { recent, anotherExample } };
}

export function retrieveWikiContext(query: string, options: RetrievalOptions): WikiRetrievalResult {
  const index = getWikiRetrievalIndex();
  if (targetsHiddenPage(query)) return emptyRetrievalResult(index, 'hidden-page');
  if (targetsSensitiveInformation(query)) return emptyRetrievalResult(index, 'sensitive-query');
  if (isExplicitGeneralConversation(query, options.language)) return emptyRetrievalResult(index);

  // These are untrusted reading preferences, never proof of what a visitor
  // saw. Resolve IDs against public articles before any evidence ranking.
  if (options.followUpChunks?.length) {
    const prior = new Set([options.followUpSlug, ...(options.followUpSlugs || [])]);
    const hints = new Set(options.followUpChunks.slice(0, DEFAULT_SOURCE_LIMIT));
    const followUpChunks = index.chunks.filter(c =>
      c.language === options.language && prior.has(c.slug) && hints.has(c.chunkId)).map(c => c.chunkId);
    options = { ...options, followUpChunks };
  }
  const limit = Math.max(1, Math.min(MAX_SOURCE_LIMIT, options.limit || DEFAULT_SOURCE_LIMIT));
  const reading = researchReading(index, query, options, limit) || paperReading(index, query, options, limit);
  if (reading) return continueReading(reading, query, options);
  const intent = homepageIntent(query, options.language) || homepageIntent(query, options.language === 'zh' ? 'en' : 'zh');
  if (intent) {
    const selected = selectBoundedTargets(
      index,
      HOME_INTENT_TARGETS[options.language][intent],
      options.language,
      limit,
      'home-intent:' + intent
    );
    if (selected.length > 0) return { ...boundedRetrievalResult(index, selected), answerFocus: intent === 'research-overview' ? intent : undefined };
  }

  if (isContextReference(query, options.language)) {
    const selected = selectContextReferenceSources(index, options.contextSlug || '', options.language, limit);
    return selected.length > 0 ? boundedRetrievalResult(index, selected) : emptyRetrievalResult(index);
  }
  const { scored, terms } = scoreChunks(index, query, options.language, options.contextSlug);
  const ranked = selectSources(scored, limit, options.contextSlug);
  const selected = paperLookupSources(query, scored, ranked, limit);
  const matched = new Set(selected.flatMap((item) => item.matchedTerms));
  const substantiveTerms = terms.filter((term) => !IDENTITY_QUERY_TERMS.has(term));
  const matchedSubstantiveTerms = substantiveTerms.filter((term) => matched.has(term));
  const queryCoverage = terms.length > 0 ? matched.size / terms.length : 0;
  const topScore = selected[0]?.score || 0;
  const evidenceScore = Math.min(1, queryCoverage * 0.65 + Math.min(1, topScore / 24) * 0.35);
  const identityOnlyEvidence = substantiveTerms.length > 0 && matchedSubstantiveTerms.length === 0;
  const requestedChineseTopic = options.language === 'zh' ? requestedChineseTopicPhrase(query) : null;
  const requestedChineseTopicMatched = !requestedChineseTopic || selected.some((item) => [
    item.prepared.title,
    item.prepared.section,
    item.prepared.aliases,
    item.prepared.tags,
    item.prepared.summary,
    item.prepared.body,
  ].some((field) => field.replace(/\s+/g, '').includes(requestedChineseTopic)));
  const weakEvidence = identityOnlyEvidence
    || evidenceScore < 0.35
    || topScore < 8
    || (options.language === 'en' && queryCoverage < 0.6)
    || !requestedChineseTopicMatched;
  const shouldAbstain = selected.length === 0 || weakEvidence;
  const groundedSelection = shouldAbstain ? [] : selected;
  const packed = contextForSources(groundedSelection);
  const blockedReason = shouldAbstain && isXinbaoPublicTopicQuery(query, options.language)
    ? 'insufficient-evidence'
    : null;

  return {
    indexVersion: index.indexVersion,
    indexFingerprint: index.indexFingerprint,
    totalChunks: index.chunks.length,
    sources: packed.sources.map(({ prepared, score, matchedTerms }) => ({
      chunkId: prepared.chunk.chunkId,
      contentHash: prepared.chunk.contentHash,
      slug: prepared.chunk.slug,
      title: prepared.chunk.title,
      section: prepared.chunk.section,
      href: prepared.chunk.href,
      score: Number(score.toFixed(3)),
      matchedTerms: matchedTerms.slice(0, 8)
    })),
    context: packed.context,
    passages: packed.sources.map(s => s.excerpt || s.prepared.chunk.content),
    evidenceScore: Number(evidenceScore.toFixed(3)),
    queryCoverage: Number(queryCoverage.toFixed(3)),
    shouldAbstain,
    blockedReason
  };
}

export function clearWikiRetrievalCache() {
  cachedIndex = null;
  cachedPrepared = null;
  cachedHiddenQueryPhrases = null;
}
