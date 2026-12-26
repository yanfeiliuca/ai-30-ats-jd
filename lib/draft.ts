import { writing } from './ui-strings';
const ignore = new Set('岗位 职位 描述 任职 要求 招聘 工作 职责 负责 相关 优先 本科 学历 经验 以上 至少 熟悉 了解 能够 具备 具有 掌握 熟练 精通 使用 进行 完成 良好 一定 以及 其他 参与 包括 任职要求 岗位职责 公司 团队 需要 协助 根据 推动 通过 能力 独立 可以 较强 对于 主要 例如 我们 希望 优秀 你将 项目 业务 专业 以上学历 职务 任职资格 职位描述 任职条件 有关 技能 资格 条件 经验者 年以 及以上 相关专业 或者 语言 the and for are you from with that this these our have will can your has not who their all they must was his her had but job description work experience years able required using good about within what that into one she him first than there been were could would should'.split(' '));
const compounds = /用户研究|用户运营|增长运营|内容运营|数据分析|数据可视化|财务分析|需求分析|数据清洗|项目管理|产品设计|交互设计|机器学习|深度学习|自然语言处理|短视频|新媒体|跨部门沟通|供应链|用户画像|市场调研|客户关系管理|电商运营|活动策划|搜索引擎优化|自动化测试|单元测试|数据建模|数据仓库|敏捷开发|风险控制|产品原型|招聘流程|库存管理|质量管理|视觉设计|团队协作|文案撰写|合同管理|渠道拓展|用户增长|转化率|财务报表|Power BI|Google Analytics|A\/B 测试/gi;
function tokens(text:string){
 const words = new Set<string>();
 const remaining = text.replace(compounds,m=>{words.add(m);return ' '}).replace(/(?:[A-Za-z][\w-]*(?:\.[a-zA-Z0-9]+)*(?:\+\+|#)?|\.NET)/g,m=>{if(!ignore.has(m.toLowerCase())&&(m.length>=2||/[CR]/.test(m)))words.add(m);return ' '});
 const segmenter = new Intl.Segmenter('zh',{granularity:'word'});
 for(const {segment:w,isWordLike} of segmenter.segment(remaining)) if(isWordLike&&w.length>=2&&/^[\u3400-\u9fff]+$/.test(w)&&!ignore.has(w)) words.add(w);
 return Array.from(words);
}
export function analyse(jd:string,cv:string){
 const terms=new Map<string,{word:string;source:string;score:number;count:number;found:boolean}>();
 const body=cv.toLowerCase();
 const sentences=jd.trim().split(/[。！？；;\n]|\.\s/).map(x=>x.trim()).filter(Boolean);
 for(const sentence of sentences){
  for(const word of tokens(sentence)){
   const key=word.toLowerCase();const old=terms.get(key);
   const count=sentence.toLowerCase().split(key).length-1;
   if(old){old.count+=count;old.score+=count*3;continue}
   const source=sentence.length<150?sentence:sentence.slice(Math.max(0,sentence.indexOf(word)-45),sentence.indexOf(word)+65);
   const score=(/[a-z]/i.test(word)?4:Math.min(word.length,5))+(count-1)*3+(/要求|必备|必须|熟练|掌握/.test(source)?2:0);
   const found=/^[a-z]/i.test(word)?new RegExp('(?:^|[^a-z0-9_])'+key.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'(?![a-z0-9_])','i').test(body):body.includes(key);
   terms.set(key,{word,source,score,count,found});
  }
 }
 return Array.from(terms.values()).sort((a,b)=>b.score-a.score).slice(0,24);
}
export function draft(jd:string,cv:string,terms=analyse(jd,cv)){
 const first=jd.trim().replace(/^(?:职位名称|岗位名称|招聘岗位|职位|岗位|招聘|诚聘|招募)[：:\s]*/,'').split(/[\n，,。；;：:！|]/)[0].trim();
 const role=first.length<=32 && !/^(?:岗位职责|任职|职责|要求|负责|熟悉|精通|掌握|职位描述|工作内容)/.test(first)?first:'';
 const evidence=Array.from(new Set(cv.trim().split(/[。；;\n]|\.\s/).map(s=>s.replace(/^[•·\s-]+/,'').trim()).filter(s=>s&&!/^(联系方式|姓名|邮箱|手机|电话|教育背景|工作经历|个人经历|工作经验|项目经验|个人简历)(?:[：:]|$)/.test(s))));
 const weighted=evidence.map(text=>({text,score:terms.reduce((n,t)=>n+(text.toLowerCase().includes(t.word.toLowerCase())?t.score:0),0)+(/\d/.test(text)?3:0)+(text.length>10?2:0)})).sort((a,b)=>b.score-a.score);
 const facts=weighted.slice(0,3).map(x=>x.text);if(!facts.length)facts.push(cv.trim());
 const shared=terms.filter(t=>t.found&&facts.some(x=>x.toLowerCase().includes(t.word.toLowerCase()))&&t.word!==role).slice(0,3);
 const focus=shared.length?shared:terms.filter(t=>t.word!==role).slice(0,2);
 return writing.compose(role,focus.map(t=>t.word).join('、'),facts,shared.length>0);
}
