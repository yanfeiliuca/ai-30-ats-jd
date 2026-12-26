// The words the site's own code writes, in every language the site serves.
//
// Page copy lives in content/*.json. Everything else a visitor reads comes
// from here: a tool's labels, buttons, placeholders, progress and result
// states, error messages and their fixes, aria-labels, the header's and the
// footer's own words. A component never writes a sentence inline.
//
// How a page uses it: the page (a server component) knows its language
// (the resolved locale's code, or siteConfig.language) and passes
// `uiStringsFor(language)` to its "use client" tool as a prop; the tool
// renders `t.someKey`. This module imports nothing, so a client component
// that does import it ships only these strings, never lib/site-config.json.
// A new language is then a data change: add its entry below and its pages
// under /{code}/, and no component changes.
//
// The site's to write and extend: the starter ships it empty.

/** Every string the site's code uses, in the primary language. */
const primary = {
  // toolStart: "Start",
  // toolErrorTooLarge: "This file is over {limit}. Trim it or pick a smaller one.",
} satisfies Record<string, string>;

export type UiStringKey = keyof typeof primary;
export type UiStrings = Record<UiStringKey, string>;

/** Each secondary language, keyed by its locale code ("es", "pt"). Written
 * for that market, not translated word for word: its examples, units and
 * genres are the ones its visitors know. A key left out shows the primary
 * text, which QA reports on that locale's pages. */
const translations: Record<string, Partial<UiStrings>> = {
};

/** The strings of one language, the primary text filling any key it lacks. */
export function uiStringsFor(language: string): UiStrings {
  const code = (language || "").trim().toLowerCase();
  const own = translations[code] ?? translations[code.split("-")[0]] ?? {};
  return { ...primary, ...own } as UiStrings;
}

/** Fill "{name}" slots: formatMessage(t.toolErrorTooLarge, { limit: "50 MB" }). */
export function formatMessage(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (slot, name: string) => (name in values ? String(values[name]) : slot));
}

/** A number as this language writes it (1,234.5 or 1.234,5). */
export function formatNumber(value: number, language: string, options?: Intl.NumberFormatOptions): string {
  return new Intl.NumberFormat(language || "en", options).format(value);
}

/** A price in its own currency, as this language writes it (R$ 29,90, 9,99 €). */
export function formatPrice(amount: number, currency: string, language: string): string {
  return new Intl.NumberFormat(language || "en", { style: "currency", currency }).format(amount);
}

export const writing={
 compose:(role:string,focus:string,facts:string[],shared:boolean)=>[
 '招聘团队您好：',
 `我想应聘${role?'贵公司的「'+role+'」岗位':'贵公司发布的这个职位'}。`+(focus?(shared?`读到招聘信息中有关${focus}的要求时，我想到了自己的一段相关经历。`:`我尤其关注这个岗位对${focus}的要求。`):''),
 facts.map((fact,i)=>(!i&&!/^(我|在|本人|曾|任职)/.test(fact)?'我曾':'')+fact.replace(/[。.]$/,'')+'。').join(''),
 `如果有机会面试，我希望进一步了解${role?'这个岗位':'团队'}当前的工作重点，也愿意详细介绍上述工作中我的具体做法。感谢您抽时间阅读我的申请，期待您的回复！`,
 '此致\n敬礼！'].join('\n\n'),
};
export const desk={
 jd:'粘贴职位描述',cv:'粘贴个人经历',jdHint:'粘贴招聘信息中的岗位名称、职责和任职要求…',cvHint:'粘贴简历中的项目经历、具体做法和成果…',count:'字',letter:'生成我的求职信',match:'检查关键词',wait:'正在对照职位要求…',both:'先粘贴职位描述和个人经历',needJd:'先粘贴职位描述',needCv:'先粘贴个人经历',privacy:'免费在本机处理，不上传内容。',copy:'复制全文',save:'下载 .txt',copied:'已复制',failed:'复制失败，请选中文本手动复制。',edit:'编辑求职信',saveFailed:'下载失败，请重试。',missing:'缺口清单',source:'职位原文',matched:'已匹配',miss:'未匹配',why:'职位中提到，个人经历中未找到相同写法。',repeat:'次',suggest:'若确实做过，可补：',before:'在［项目］中，我围绕「',after:'」完成了［具体工作］，结果是［真实成果］。',none:'提取的关键词均已出现，请再核对对应经历。',noTerms:'没有识别到明确的关键词，请补充具体的岗位职责或技能要求。',
 sample:'求职示例',try:'试用这组示例',undo:'恢复原来的内容',demoJd:'招聘数据分析师，负责用户增长分析，要求熟练使用 SQL 和 Tableau 制作周报。',demoCv:'使用 SQL 汇总了 12 个渠道的注册数据，把用户增长周报的整理时间从半天缩短到 1 小时。',reset:'清空重写',check:'请填写此项',stale:'输入已更改，以下仍是上一次的结果。',error:'未能处理文本，请检查输入并重试。',file:'求职信.txt',matchSample:'示例缺口',demoLetter:'示例求职信',title:'求职信',feedback:'反馈使用体验',faq:'常见问题',
};
export const chrome={skip:'跳到主要内容',menu:'菜单',credit:'由 ShipSite 构建',faq:'常见问题',account:{signIn:'登录',pending:'正在连接',signOut:'退出登录',pricing:'查看价格',manage:'管理订阅',retry:'重试',unavailable:'登录暂不可用',account:'我的账户',loading:'正在检查',free:'免费版'}};
export const inner={email:'回复邮箱',message:'留言内容',hint:'请先隐去姓名、电话等个人信息。',send:'提交留言',pending:'正在提交…',done:'留言已保存，我们会通过邮箱回复。',invalid:'请填写有效的回复邮箱和留言。',failed:'留言未保存，请检查网络后重试。',index:'本页内容',soon:'会员暂未开放',checked:'核对日期：',per:'/月'};
