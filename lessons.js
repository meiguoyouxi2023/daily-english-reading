// 每日英语精读 — 课程数据。最新的一篇放在最前面。Day N 对齐《新概念英语》第二册 Lesson N 的语法重点，短文为原创工作场景。
window.LESSONS = [
  {
    id: "2026-12-16",
    day: 2,
    title: "We Have Just Finished the Design",
    titleCn: "谈交期：设计刚完成",
    level: "新概念2 Lesson 2 · 现在完成时 · 工作场景：谈交期",
    sentences: [
      { en: "We have just finished the design for the bushing press.", cn: "我们刚完成衬套压装设备的设计。", note: "现在完成时 = have/has + 过去分词；just（刚刚）放在 have 和过去分词之间。" },
      { en: "I have already sent the drawing to the customer.", cn: "我已经把图纸发给客户了。", note: "already（已经）也放在 have 和过去分词之间；send 的过去分词是 sent。" },
      { en: "He has not replied yet.", cn: "他还没有回复。", note: "yet（还）用在否定句末尾；has not = hasn't，主语是 he 用 has。" },
      { en: "Have you checked the lead time with the supplier?", cn: "你和供应商确认过交期了吗？", note: "现在完成时疑问句：Have you + 过去分词；lead time = 交期（比 delivery time 更常用）。" },
      { en: "We have tested the press three times this week.", cn: "这周我们已经测试了三次这台压机。", note: "this week 还没结束，用现在完成时；three times = 三次。" },
      { en: "The supplier has promised to deliver the parts on Friday.", cn: "供应商承诺周五交付零件。", note: "promise to do = 承诺做某事；具体某一天用 on，如 on Friday。" },
      { en: "So we can finish the equipment in six weeks.", cn: "所以我们六周内能完成这台设备。", note: "in six weeks = 六周内/六周后；equipment 是不可数名词，不加 s。" },
      { en: "I have just written a short email about the delivery date.", cn: "我刚写了一封关于交付日期的简短邮件。", note: "write 的过去分词是 written（write-wrote-written，要背）；delivery date = 交付日期。" },
      { en: "We have not signed the contract yet, but we are very close.", cn: "我们还没签合同，但已经很接近了。", note: "sign the contract = 签合同；have not ... yet = 还没有……" }
    ],
    words: [
      { w: "lead time", cn: "交期、交付周期", eg: "check the lead time 确认交期" },
      { w: "drawing", cn: "图纸", eg: "send the drawing to the customer 把图纸发给客户" },
      { w: "supplier", cn: "供应商", eg: "our supplier 我们的供应商" },
      { w: "deliver", cn: "交付、送达", eg: "deliver the parts on Friday 周五交付零件" },
      { w: "promise", cn: "承诺（promise to do）", eg: "promise to deliver 承诺交付" },
      { w: "already / yet", cn: "已经 / 还（否定和疑问句末）", eg: "I have already sent it. / He has not replied yet." },
      { w: "contract", cn: "合同", eg: "sign the contract 签合同" },
      { w: "design", cn: "设计", eg: "finish the design 完成设计" }
    ],
    quiz: [
      { q: "We ___ just finished the design.", options: ["have", "has", "are"], answer: "have", why: "主语 we 用 have；现在完成时是 have/has + 过去分词。" },
      { q: "He has not replied ___.", options: ["already", "yet", "just"], answer: "yet", why: "否定句末尾用 yet，表示“还没有”。" },
      { q: "The supplier will deliver the parts ___ Friday.", options: ["in", "on", "at"], answer: "on", why: "具体某一天用 on，如 on Friday；in 用于月份/年份，at 用于时刻。" }
    ]
  },
  {
    id: "2026-12-15",
    day: 1,
    title: "A Customer Visited Us",
    titleCn: "客户来参观工厂",
    level: "新概念2 Lesson 1 · 一般过去时 · 工作场景：客户参观",
    sentences: [
      { en: "Yesterday, a customer from Germany visited our factory.", cn: "昨天，一位来自德国的客户参观了我们工厂。", note: "visited 是一般过去时，yesterday（昨天）是过去时的标志词。" },
      { en: "I met him at the gate at nine o'clock.", cn: "我九点在工厂门口接他。", note: "meet 的过去式是 met（不规则，要背）；几点钟用 at。" },
      { en: "He looked at our equipment on the production line.", cn: "他看了我们产线上的设备。", note: "look at = 看；on the production line = 在产线上。" },
      { en: "He asked many questions about quality and delivery time.", cn: "他问了很多关于质量和交期的问题。", note: "ask questions about = 问关于……的问题；delivery time = 交期。" },
      { en: "I showed him how we assemble control arms.", cn: "我给他演示了我们如何装配控制臂。", note: "show somebody how = 给某人演示如何做；show 的过去式是 showed。" },
      { en: "He was very interested in our custom equipment.", cn: "他对我们的非标设备很感兴趣。", note: "be interested in = 对……感兴趣，介词用 in；was 是 be 的过去式。" },
      { en: "We talked about the price for about an hour.", cn: "我们谈了大约一个小时的价格。", note: "talk about = 谈论；for about an hour = 大约一个小时（持续时间用 for）。" },
      { en: "In the end, he said, \"Your equipment looks great.\"", cn: "最后，他说：“你们的设备看起来很棒。”", note: "say 的过去式是 said；look great = 看起来很棒。" },
      { en: "I was happy, but I knew the real work started after his visit.", cn: "我很高兴，但我知道，真正的工作在他参观之后才开始。", note: "know 的过去式是 knew；after his visit = 在他参观之后。" }
    ],
    words: [
      { w: "visit", cn: "参观、拜访（过去式 visited）", eg: "visit our factory 参观我们工厂" },
      { w: "customer", cn: "客户", eg: "a customer from Germany 一位德国客户" },
      { w: "gate", cn: "大门、门口", eg: "at the gate 在门口" },
      { w: "interested", cn: "感兴趣的（be interested in）", eg: "interested in our equipment 对我们的设备感兴趣" },
      { w: "price", cn: "价格", eg: "talk about the price 谈价格" },
      { w: "in the end", cn: "最后、最终", eg: "In the end, he said yes. 最后他同意了。" },
      { w: "show", cn: "演示、展示（过去式 showed）", eg: "show him how we work 给他演示我们怎么工作" },
      { w: "delivery time", cn: "交期", eg: "questions about delivery time 关于交期的问题" }
    ],
    quiz: [
      { q: "Yesterday, the customer ___ our factory.", options: ["visit", "visited", "visits"], answer: "visited", why: "yesterday 是过去，动词用过去式 visited。" },
      { q: "I ___ him at the gate at nine o'clock.", options: ["meet", "met", "meets"], answer: "met", why: "meet 的过去式是 met，不规则变化。" },
      { q: "He was interested ___ our equipment.", options: ["in", "on", "at"], answer: "in", why: "be interested in 是固定搭配，介词用 in。" }
    ]
  }
];
