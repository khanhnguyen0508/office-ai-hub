import { UseCaseTranslationOverlay } from '@/types';

export const USE_CASES_ZH: Record<string, UseCaseTranslationOverlay> = {
  'uc-1': {
    title: '生成支持多条件查找与自动容错的 Excel / Google Sheets 公式',
    summary: '将复杂的多列数据查找需求转化为 100% 精准的 Excel 公式（XLOOKUP / INDEX-MATCH / FILTER），并自动内置错误捕获机制。',
    difficulty: '基础',
    estimatedTime: '3 分钟',
    tags: ['Excel', 'Google Sheets', 'XLOOKUP', '函数公式', '数据清洗'],
    benefits: [
      '无需死记硬背复杂的 INDEX、MATCH 或 SUMIFS 语法',
      '自动嵌套 IFERROR，避免表格出现难看的 #N/A 报错',
      '附带逐个参数的通俗解释，让您真正理解公式原理',
    ],
    workflow: [
      {
        stepNumber: 1,
        title: '明确表格数据结构',
        description: '确认输入数据所在列（例如：A 列为员工编号，B 列为月份，C 列为销售额）。',
        details: [
          '如涉及跨表查找，请记下准确的工作表名称。',
          '明确您需要提取并返回哪一列的数据。',
        ],
        proTip: '无需复制整份 Excel 文件，只需描述 2-3 个列名，AI 即可准确理解。',
      },
      {
        stepNumber: 2,
        title: '填写下方表单并复制提示词',
        description: '选择您使用的 Excel 版本（365/2021 或旧版 2016），以便 AI 选用 XLOOKUP 或 INDEX-MATCH。',
        proTip: '如果使用 Excel 2016 及更早版本，请选择旧版以避免不支持 XLOOKUP 的报错。',
      },
      {
        stepNumber: 3,
        title: '粘贴到 AI 并将公式填入表格',
        description: '将生成的公式粘贴到目标单元格并按回车即可。',
        proTip: '如果公式返回空值，请检查两张表的编号格式（文本与数字）是否一致。',
      },
    ],
    beforeAfter: {
      context: '按商品编码与地区查询单价',
      before: '手动逐行筛选核对耗时 45 分钟，极易看串行导致报价出错。',
      after: '一条 XLOOKUP 公式在 0.1 秒内精准返回单价，下拉填充 1,000 行瞬间完成。',
    },
    commonMistakes: [
      '忘记使用 F4 锁定数据区域（$ 符号），导致下拉公式时引用区域偏移。',
      '数字被保存为文本格式，导致精确匹配失败。',
    ],
    variableLabels: {
      software: {
        label: '使用的表格软件',
        optionsLabels: ['Microsoft Excel', 'Google Sheets'],
      },
      version: {
        label: '软件版本',
        optionsLabels: [
          'Excel 365 / 2021（支持 XLOOKUP/FILTER）',
          'Excel 2016 / 2019（使用 INDEX/MATCH/SUMIFS）',
          'Google Sheets（最新版）',
        ],
      },
      result_column: { label: '需要提取结果的列名', placeholder: '例如：D 列（实际单价）或工资列' },
      conditions: { label: '多条件匹配规则', placeholder: '描述需要同时满足的条件...' },
      data_range: { label: '源数据区域', placeholder: '例如：A2:E200 或 Sheet2!A:F' },
      error_handling: {
        label: '未找到时的处理方式',
        optionsLabels: ['返回“未找到”', '返回数字 0', '留空 ""'],
      },
    },
  },
  'uc-2': {
    title: '撰写委婉而坚定的客户催款邮件：高效回款不伤和气',
    summary: '按逾期程度分级（逾期 5 天、15 天、30 天）的标准商务催款邮件模板，既能及时收回货款，又能维护长期合作关系。',
    difficulty: '基础',
    estimatedTime: '2 分钟',
    tags: ['邮件', '应收账款', '商务谈判', '财务', '销售'],
    benefits: [
      '避免生硬指责导致客户反感甚至合作破裂',
      '清晰列出发票号、金额、到期日与收款账户信息',
      '在客户资金周转困难时提供分期付款沟通方案',
    ],
    workflow: [
      {
        stepNumber: 1,
        title: '整理账单明细',
        description: '准备好合同号/发票号、原定到期日及准确未付金额。',
        proTip: '发送催款邮件时建议再次附上发票扫描件或验收单。',
      },
      {
        stepNumber: 2,
        title: '选择匹配的催款级别',
        description: '根据逾期天数选择温和提醒或正式暂停服务通知。',
        proTip: '逾期 7 天以内，可先善意假设对方财务可能漏看邮件。',
      },
      {
        stepNumber: 3,
        title: '自定义并发送',
        description: '填写下方表单，复制生成的邮件并通过公司邮箱发送。',
        proTip: '邮件主题建议加上 [付款提醒] 或 [紧急] 前缀并附带发票编号。',
      },
    ],
    beforeAfter: {
      context: '跟进逾期 15 天的对公款项',
      before: '发送语气焦急的口语化催款消息，客户感到不被尊重反而继续拖延。',
      after: '得体严谨的商务邮件，援引合同条款并明确周五截止时间，对方财务当天审批付款。',
    },
    commonMistakes: [
      '使用情绪化指责，而非围绕标准财务流程沟通。',
      '忘记附带收款账号，导致客户来回邮件询问浪费时间。',
    ],
    variableLabels: {
      client_name: { label: '客户 / 合作公司名称', placeholder: '例如：安富科技有限公司' },
      contact_person: { label: '收件人姓名与职位', placeholder: '例如：张先生 - 财务主管' },
      invoice_ref: { label: '发票号 / 合同编号', placeholder: '发票号或合同号' },
      amount: { label: '待付金额', placeholder: '数字与大写金额' },
      overdue_days: {
        label: '逾期状态',
        optionsLabels: [
          '即将到期（提前 3 天提醒）',
          '轻度逾期（3-7 天 - 首次提醒）',
          '中度逾期（15 天 - 第二次提醒）',
          '严重逾期（30 天以上 - 最后通牒）',
        ],
      },
      tone_level: {
        label: '期望语气',
        optionsLabels: [
          '友好、委婉提醒',
          '专业、尊重但坚定',
          '严肃、援引合同违约条款',
        ],
      },
      payment_info: { label: '收款银行账户信息', placeholder: '账号、开户行、户名' },
      next_action: { label: '截止时间与后续措施', placeholder: '付款截止时间' },
    },
  },
  'uc-3': {
    title: '将杂乱的会议记录一键转化为结构化行动计划表（Action Plan）',
    summary: '把零散的会议速记或录音转写整理为清晰的执行清单：具体任务、负责人（PIC）、交付物与截止日期。',
    difficulty: '基础',
    estimatedTime: '2 分钟',
    tags: ['会议纪要', '行动计划', '行政管理', '自动化'],
    benefits: [
      '权责清晰，杜绝会后“我不记得当时怎么定的”推诿情况',
      '60 秒内即可发出专业水准的全员会议复盘邮件',
      '快速识别被遗漏负责人的关键事项',
    ],
    workflow: [
      {
        stepNumber: 1,
        title: '收集原始会议记录',
        description: '直接粘贴您在会议中快速记录的草稿文本（无需排版）。',
        proTip: '发言人姓名和具体数字越清晰，生成的行动计划就越准确。',
      },
      {
        stepNumber: 2,
        title: '补充会议基本信息',
        description: '填写会议主题、日期与参会人员，自动生成 Markdown 表格。',
        proTip: 'Markdown 表格可直接粘贴到 Notion、飞书文档或 Excel 中。',
      },
      {
        stepNumber: 3,
        title: '核对并发送给团队',
        description: '复核截止时间后立即同步给相关干系人。',
        proTip: '会后 2 小时内发出纪要，能极大提升团队执行力与个人专业度。',
      },
    ],
    beforeAfter: {
      context: '总结季度预算分配会议',
      before: '一页涂改潦草的笔记或 50 条群消息，第二天谁也记不清各自任务。',
      after: '清晰的 P1/P2/P3 优先级行动表，负责人与交付日期一目了然。',
    },
    commonMistakes: [
      '任务描述过于宽泛（如“调研市场”），未写明具体交付物。',
      '负责人只写“市场部”，而未落实到具体个人。',
    ],
    variableLabels: {
      meeting_title: { label: '会议主题 / 名称', placeholder: '例如：Sprint 复盘会或高管周会' },
      meeting_date: { label: '会议日期', placeholder: '例如：2026/11/28' },
      attendees: { label: '参会人员', placeholder: '参会者名单' },
      meeting_raw_notes: { label: '原始会议速记内容', placeholder: '将会议草稿粘贴到此处...' },
    },
  },
  'uc-4': {
    title: '搭建极具说服力的 10 页高管汇报 PPT 大纲',
    summary: '按麦肯锡金字塔结构（背景 -> 痛点 -> 方案 -> 计划 -> 预算）将项目想法转化为逻辑严密的汇报框架。',
    difficulty: '中级',
    estimatedTime: '4 分钟',
    tags: ['PowerPoint', '演示汇报', 'Slide Deck', '商业路演', '工作报告'],
    benefits: [
      '遵循金字塔原理，层层递进直击重点',
      '为每一页提供结论型标题、核心要点及推荐图表类型',
      '节省 80% 面对空白 PPT 无从下手的时间',
    ],
    workflow: [
      {
        stepNumber: 1,
        title: '明确汇报核心目的',
        description: '您希望老板审批预算、增加人手，还是仅仅同步项目进度？',
        proTip: '目标越明确，结尾页的行动号召（Call to Action）就越有力。',
      },
      {
        stepNumber: 2,
        title: '填写项目与预算信息',
        description: '输入方案背景、预算需求及预计汇报时长（如 15 分钟）。',
        proTip: '高管通常只有 10-15 分钟听取核心汇报，务必精炼。',
      },
      {
        stepNumber: 3,
        title: '套入公司 PPT 模板',
        description: '将逐页大纲填入现有演示文稿模板即可。',
        proTip: '牢记“一页只传递一个核心观点”的原则。',
      },
    ],
    beforeAfter: {
      context: '申请新项目试点预算',
      before: '每页堆满密密麻麻的文字，讲了 20 分钟老板还在问“你到底需要多少钱？”。',
      after: '10 页结构清晰的结论型幻灯片，老板当场拍板批准试点预算。',
    },
    commonMistakes: [
      '使用“现状”、“方案”等空泛标题，而非直接给出结论的 Action Title。',
      '单页文字超过 6 行，导致听众注意力分散。',
    ],
    variableLabels: {
      slide_count: {
        label: '期望页数',
        optionsLabels: [
          '5 页（5 分钟简短路演）',
          '10 页（标准 15 分钟汇报）',
          '15 页（30 分钟深度报告）',
        ],
      },
      audience: { label: '汇报对象', placeholder: '例如：直属领导、潜在客户' },
      project_name: { label: '项目 / 报告名称', placeholder: '项目或活动名称' },
      core_goal: { label: '核心目标', placeholder: '希望达成的具体结果' },
      current_situation: { label: '现状与核心痛点', placeholder: '亟待解决的问题' },
      proposal_budget: { label: '核心方案与预算', placeholder: '解决方案与预估费用' },
      duration: { label: '汇报时长', placeholder: '例如：15 分钟' },
    },
  },
  'uc-5': {
    title: '撰写高吸引力招聘 JD 与 STAR 行为面试题库',
    summary: '告别千篇一律的模板化 JD，并配套 STAR（情境-任务-行动-结果）面试题与评分标准，精准识人。',
    difficulty: '基础',
    estimatedTime: '3 分钟',
    tags: ['招聘', 'HR', 'JD', '面试', 'STAR 面试法'],
    benefits: [
      '突出成长空间与团队价值，吸引高质量候选人',
      '每道面试题附带优秀回答特征（Green Flag）与避雷信号（Red Flag）',
      '帮助用人部门快速对齐候选人画像',
    ],
    workflow: [
      {
        stepNumber: 1,
        title: '与用人部门对齐核心产出',
        description: '明确该岗位入职后最关键的 3 项实际任务。',
        proTip: '不要照抄网上的 JD，应聚焦该岗位要解决的真实业务问题。',
      },
      {
        stepNumber: 2,
        title: '填写薪资与文化并生成题库',
        description: '在下方表单输入薪资范围、职级与公司文化。',
        proTip: 'STAR 面试法能有效过滤掉背诵标准答案的候选人。',
      },
      {
        stepNumber: 3,
        title: '在面试中结构化评估',
        description: '对照参考标准记录候选人表现并打分。',
        proTip: '重点追问“A（Action）”：具体是你个人做了什么，而不是团队做了什么。',
      },
    ],
    beforeAfter: {
      context: '招聘数字营销专员',
      before: '套用网上“吃苦耐劳”模板，收到 100 份不匹配的简历。',
      after: '精准体现企业文化的 JD 加上 STAR 面试题，30 分钟即可识别实战型人才。',
    },
    commonMistakes: [
      '提问封闭式的是/否问题，让候选人轻松敷衍过关。',
      '岗位要求脱离实际薪资预算。',
    ],
    variableLabels: {
      job_title: { label: '招聘职位', placeholder: '例如：总账会计、资深后端工程师' },
      department: { label: '所属部门 / 行业', placeholder: '例如：财务会计部' },
      level: {
        label: '职级要求',
        optionsLabels: ['实习生 / 初级', '中级专员（2-3 年经验）', '高级专员 / 团队主管'],
      },
      salary_range: { label: '薪资福利范围', placeholder: '例如：15K - 22K + 月度绩效奖金' },
      key_tasks: { label: '前 6 个月 3 项核心任务', placeholder: '候选人需解决的 3 个关键问题' },
      company_culture: { label: '团队与公司文化', placeholder: '工作氛围与价值观' },
    },
  },
  'uc-6': {
    title: '撰写专业级 LinkedIn 行业洞察与个人品牌帖文',
    summary: '将一次真实的工作复盘或踩坑经历转化为吸睛的 LinkedIn 帖文，前两行强力钩子吸睛，排版清爽易读。',
    difficulty: '基础',
    estimatedTime: '2 分钟',
    tags: ['LinkedIn', '个人品牌', '内容营销', '文案写作', '社交媒体'],
    benefits: [
      '前两行强力 Hook，激发读者点击“查看更多”',
      '真诚分享实战价值，不显浮夸自吹',
      '专为手机端阅读习惯优化的短句分段排版',
    ],
    workflow: [
      {
        stepNumber: 1,
        title: '挑选一个真实故事或观点',
        description: '一次曾犯过的错误与复盘，或一条实用的职场技巧。',
        proTip: '坦诚复盘失误与成长的文章，互动率通常是炫耀成绩帖的 3 倍。',
      },
      {
        stepNumber: 2,
        title: '在表单中提炼核心观点',
        description: '填写您最希望读者记住的一条洞察。',
        proTip: '保持像与好友喝咖啡聊天般坦诚自然的口吻。',
      },
      {
        stepNumber: 3,
        title: '发布并积极回复评论',
        description: '选择早高峰或午休黄金时段发布。',
        proTip: '发布后 1 小时内回复所有评论，有助于平台算法推流。',
      },
    ],
    beforeAfter: {
      context: '打造 LinkedIn 个人影响力',
      before: '长篇大论不分段，发出去只有 2 个同事点赞。',
      after: '钩子犀利、排版清爽，收获 250+ 点赞、40 条深度评论及 3 个合作邀约。',
    },
    commonMistakes: [
      '堆砌过多标签（保留 3-5 个最相关的 Hashtag 即可）。',
      '把外部链接直接放在正文里导致被平台限流（建议放评论区）。',
    ],
    variableLabels: {
      topic: { label: '文章主题', placeholder: '例如：现金流管理心得、拒绝过载工作' },
      story_context: { label: '真实故事或背景', placeholder: '简述发生过的事情' },
      core_lesson: { label: '提炼的核心洞察', placeholder: '核心价值观点' },
      target_audience: { label: '目标读者群体', placeholder: '您希望触达的人群' },
      tone_style: {
        label: '表达风格与语气',
        optionsLabels: [
          '谦逊、真诚、实战复盘',
          '坦率犀利、打破传统认知',
          '客观理性、数据驱动专家风',
        ],
      },
    },
  },
  'uc-7': {
    title: 'AI 自动核对银行对账单与财务流水台账',
    summary: '60 秒内从原始银行对账单中快速揪出账目差异、漏开发票记录，并自动完成收支分类汇总。',
    difficulty: '中级',
    estimatedTime: '3 分钟',
    tags: ['银行对账单', '会计', '对账', '现金流', '发票'],
    benefits: [
      '彻底告别逐行肉眼核对数百条流水的痛苦',
      '自动标记重复扣款、缺票或金额异常项',
      '精准归类销售回款、运营费用与税费支出',
    ],
    workflow: [
      {
        stepNumber: 1,
        title: '导出银行流水与账簿数据',
        description: '从网银下载 CSV 或直接复制交易明细表。',
        proTip: '只需复制 3 列核心数据：交易日期、收支金额、转账摘要。',
      },
      {
        stepNumber: 2,
        title: '设定对账与分类规则',
        description: '在表单中填写开户行及企业特有的费用归类关键词。',
        proTip: '若单次交易超过 200 行，建议优先使用 Claude。',
      },
      {
        stepNumber: 3,
        title: '查看异常预警清单',
        description: 'AI 将输出汇总表与需要会计二次核查的疑点明细。',
        proTip: '可将核对结果归档至月度结账凭证文件夹。',
      },
    ],
    beforeAfter: {
      context: '月底核对 200 笔银行流水',
      before: '打印 10 页纸用荧光笔逐行勾兑，耗时 2 天还容易漏项。',
      after: '粘贴给 Claude，45 秒生成收支汇总表与缺票预警清单。',
    },
    commonMistakes: [
      '漏掉日期列或收支正负号。',
      '从 PDF 复制数据时千分位格式错乱。',
    ],
    variableLabels: {
      bank_name: {
        label: '开户银行',
        optionsLabels: ['Vietcombank', 'Techcombank', 'MB Bank', 'ACB / VPBank / 其他'],
      },
      data_format: { label: '输入数据格式', placeholder: '例如：网银导出的 CSV 文件' },
      classification_rules: { label: '收支分类规则', placeholder: '用于识别分类的关键词' },
      discrepancy_action: {
        label: '异常款项处理方式',
        optionsLabels: ['标红 [需核查] 并说明原因', '单独拆分至挂账待查表'],
      },
      raw_transactions: { label: '粘贴原始流水数据', placeholder: '将流水明细粘贴到此处...' },
    },
  },
  'uc-8': {
    title: '制定新员工 30 天入职融入计划（Onboarding Plan）',
    summary: '系统规划从入职第一天到满月的成长路径，帮助新人快速融入团队文化、掌握业务并降低早期离职率。',
    difficulty: '基础',
    estimatedTime: '3 分钟',
    tags: ['入职培训', '人力资源', '团队融入', '试用期'],
    benefits: [
      '让新员工从第一天起就感受到重视与清晰方向',
      '为导师（Mentor）提供完整交接清单，避免遗漏账号权限',
      '明确 30 天试用期阶段性考核标准',
    ],
    workflow: [
      {
        stepNumber: 1,
        title: '确定岗位与带教导师',
        description: '明确新人职位、所属部门及指定的 Buddy/Mentor。',
        proTip: '安排同级同事担任 Buddy，能让新人更放心地随时提问。',
      },
      {
        stepNumber: 2,
        title: '定制 30 天目标与工具清单',
        description: '填写需开通的内部系统及首月核心交付目标。',
        proTip: '第一周建议 80% 熟悉文化流程，20% 上手实操。',
      },
      {
        stepNumber: 3,
        title: '入职前提前发送计划',
        description: '在入职前将欢迎邮件连同计划发给新员工。',
        proTip: '打印一份纸质清单放在新人办公桌上效果更佳。',
      },
    ],
    beforeAfter: {
      context: '迎接新员工入职',
      before: '新人第一天到岗因 IT 没开账号干坐一天，主管太忙没人带，萌生退意。',
      after: '30 天路线图按日清晰推进，有导师带教，首月即高效产出。',
    },
    commonMistakes: [
      '第一周就安排过高难度的任务让新人倍感压力。',
      '首月缺乏定期的 1-on-1 沟通反馈。',
    ],
    variableLabels: {
      new_hire_role: { label: '新员工职位', placeholder: '例如：会计、UI/UX 设计师' },
      team_department: { label: '所属部门', placeholder: '例如：市场部' },
      seniority_level: {
        label: '员工职级',
        optionsLabels: ['实习生 / 初级', '有经验专员（中级）', '主管 / 经理'],
      },
      mentor_name: { label: '带教导师（Mentor）', placeholder: '导师姓名与职位' },
      software_tools: { label: '需开通的内部工具', placeholder: '软件系统列表' },
      month1_deliverables: { label: '30 天核心验收目标', placeholder: '首月工作目标' },
    },
  },
  'uc-9': {
    title: '撰写高转化 60 秒短视频脚本（TikTok / Reels / 视频号）',
    summary: '爆款短视频公式：前 3 秒黄金钩子留人，45 秒干货输出价值，最后 10 秒强力行动号召（CTA）。',
    difficulty: '基础',
    estimatedTime: '2 分钟',
    tags: ['TikTok', 'Reels', '短视频脚本', '内容营销'],
    benefits: [
      '抓住黄金前 3 秒心理，大幅降低用户划走率',
      '三栏分镜表：画面动作（Visual）、口播台词（Voiceover）与音效（SFX）',
      '30 分钟内批量产出 10 条高质量拍摄脚本',
    ],
    workflow: [
      {
        stepNumber: 1,
        title: '每条视频聚焦单一核心信息',
        description: '60 秒短视频只解决观众最痛的一个具体问题。',
        proTip: '切忌在 1 分钟内硬塞 5 个产品卖点。',
      },
      {
        stepNumber: 2,
        title: '选择呈现风格',
        description: '选择干货教程、情景短剧或打破误区等形式。',
        proTip: '“如果你还在……请立刻停止”类开头留存率最高。',
      },
      {
        stepNumber: 3,
        title: '按分镜拍摄并加字幕',
        description: '参照画面栏拍摄特写镜头并配醒目字幕。',
        proTip: '务必添加字幕，因为 70% 的用户会静音刷视频。',
      },
    ],
    beforeAfter: {
      context: '拍摄产品推广短视频',
      before: '平铺直叙介绍公司功能 2 分钟，前 5 秒流失 90% 观众。',
      after: '强钩子 + 三栏分镜脚本，15 分钟拍完，自然流量突破 10 万播放。',
    },
    commonMistakes: [
      '开头啰嗦“大家好我是……”，导致观众瞬间划走。',
      '未规划景别变化，画面全程固定单调。',
    ],
    variableLabels: {
      product_topic: { label: '产品或视频主题', placeholder: '例如：门店收银软件、护肤品' },
      target_audience: { label: '目标观众', placeholder: '这条视频拍给谁看？' },
      customer_pain: { label: '解决的核心痛点', placeholder: '描述令客户困扰的问题' },
      video_style: {
        label: '表现风格',
        optionsLabels: ['打破误区 + 实战教程', '职场搞笑情景剧', '沉稳专业专家风格'],
      },
      call_to_action: { label: '结尾行动号召（CTA）', placeholder: '引导评论、收藏或点击链接...' },
    },
  },
  'uc-10': {
    title: '应对客户“你们价格太贵了”异议的实战成交话术',
    summary: '将价格质疑转化为成交契机：把焦点从单纯比价转移到投资回报率（ROI）与长期隐性成本。',
    difficulty: '中级',
    estimatedTime: '3 分钟',
    tags: ['销售', '异议处理', 'B2B 销售', '商务谈判', '成交话术'],
    benefits: [
      '避免被动降价导致公司利润率受损',
      '提供 3 套实战应对方案：ROI 算账法、总拥有成本法、分阶段降低风险法',
      '保持专业顾问姿态，而非卑微求单',
    ],
    workflow: [
      {
        stepNumber: 1,
        title: '先共情并探明真实原因',
        description: '不要急于辩解，先认同：“我完全理解成本对您非常重要。”',
        proTip: '反问一句：“您目前是拿我们和哪家对比，还是受限于本期预算？”',
      },
      {
        stepNumber: 2,
        title: '填写价值与隐性风险',
        description: '列举贪图便宜买到劣质方案可能带来的后续损失。',
        proTip: '返工补救的成本往往是一开始买对方案的 5 倍。',
      },
      {
        stepNumber: 3,
        title: '运用话术推进成交',
        description: '引导客户接受试用套餐或分期付款方案。',
        proTip: '宁可赠送培训或售后保障等增值服务，也不要直接大幅降现金价。',
      },
    ],
    beforeAfter: {
      context: '客户嫌报价太贵',
      before: '慌忙申请打八折，结果客户反而怀疑原本报价虚高而不敢下单。',
      after: '冷静算清库存出错的隐性损失，客户放心按原价签单。',
    },
    commonMistakes: [
      '恶意贬低竞争对手，引起客户反感。',
      '追问“那您最多能接受多少钱？”，直接拉低自身品牌定位。',
    ],
    variableLabels: {
      product_offering: { label: '销售的产品 / 服务', placeholder: '例如：网站建设、企业培训' },
      quoted_price: { label: '报价与市场对比', placeholder: '我方报价与竞品报价' },
      customer_objection: { label: '客户原话异议', placeholder: '客户刚刚说了什么' },
      unique_value: { label: '核心差异化优势（USP）', placeholder: '我方最强优势' },
      hidden_risks: { label: '低价方案的潜在风险', placeholder: '客户可能面临的损失' },
    },
  },
  'uc-11': {
    title: '商业与服务合同隐性风险条款审查助手',
    summary: '签约前快速识别违约金过高、单方解约权、无限期拖延验收等不平等“陷阱条款”并生成修改建议。',
    difficulty: '高级',
    estimatedTime: '4 分钟',
    tags: ['合同审查', '法务', '风险排查', '行政', '商法'],
    benefits: [
      '保护企业免受对方精心埋设的不利条款侵害',
      '直接生成符合法务规范的替换措辞（Redline）',
      '大幅节省日常商务合同的初步法务审核时间',
    ],
    workflow: [
      {
        stepNumber: 1,
        title: '明确我方合同主体地位',
        description: '您是甲方（付款方/采购方）还是乙方（服务提供方/收款方）？',
        proTip: '立场不同，风险评估视角完全相反。',
      },
      {
        stepNumber: 2,
        title: '粘贴重点条款与担忧',
        description: '将对方发来的合同文本片段粘贴到下方输入框。',
        proTip: '重点关注违约金上限及主观验收标准条款。',
      },
      {
        stepNumber: 3,
        title: '发送修订建议给对方',
        description: '使用 AI 起草的委婉专业措辞进行第二轮谈判。',
        proTip: '在 Word 中开启“修订模式”方便对方法务快速核对。',
      },
    ],
    beforeAfter: {
      context: '签署大额服务合同',
      before: '草率签字未细看违约条款，三个月后被对方抓住漏洞扣除大额尾款。',
      after: 'Claude 精准标出 3 处高风险条款并重写自动验收条文，保住 100% 回款。',
    },
    commonMistakes: [
      '只看金额和付款时间，忽略末尾的违约责任条款。',
      '修改措辞过于强硬，导致对方法务拒绝配合。',
    ],
    variableLabels: {
      contract_type: { label: '合同类型', placeholder: '例如：货物买卖合同、办公租赁合同' },
      my_party_role: {
        label: '我方在合同中的角色',
        optionsLabels: ['乙方（服务提供方 / 卖方）', '甲方（采购方 / 付款方）'],
      },
      primary_concern: { label: '最担忧的问题', placeholder: '您最担心的风险点' },
      governing_law: { label: '适用法律', placeholder: '适用管辖法律' },
      contract_text: { label: '待审查合同条款正文', placeholder: '将合同条款粘贴到此处...' },
    },
  },
  'uc-12': {
    title: '撰写专业得体的请假与工作交接邮件',
    summary: '规范的职场请假邮件模板（年假、病假、事假），附带清晰的工作交接与紧急联系人安排，让主管秒批。',
    difficulty: '基础',
    estimatedTime: '2 分钟',
    tags: ['请假', '邮件', '工作交接', '行政', '职场沟通'],
    benefits: [
      '体现高度责任心，确保团队工作不断档',
      '要素齐全：请假事由、起止时间、顶岗同事与紧急联系方式',
      '让领导在审批时感到完全放心',
    ],
    workflow: [
      {
        stepNumber: 1,
        title: '提前与顶岗同事沟通好',
        description: '请一位熟悉业务的同事在您休假期间协助处理紧急事项。',
        proTip: '承诺对方休假时您也会同样全力支持。',
      },
      {
        stepNumber: 2,
        title: '填写休假日期与交接计划',
        description: '准确填写离岗、返岗日期及紧急联系方式。',
        proTip: '涉及私密家庭事务只需写“处理个人家庭事务”，无需过度解释。',
      },
      {
        stepNumber: 3,
        title: '发送邮件并抄送相关方',
        description: '年假提前 3-5 天发送，突发病假尽量清晨发出。',
        proTip: '记得开启邮箱的“自动回复（Out of Office）”功能。',
      },
    ],
    beforeAfter: {
      context: '申请 3 天休假',
      before: '在聊天软件发一句“领导我明天请假”，没有任何交接说明，领导心里没底。',
      after: '条理清晰的邮件写明顶岗人员与共享网盘链接，5 分钟内获批。',
    },
    commonMistakes: [
      '计划内休假未提前足够时间报备。',
      '休假期间完全失联，未留紧急联系电话。',
    ],
    variableLabels: {
      manager_name: { label: '直属领导姓名', placeholder: '例如：王经理' },
      manager_title: { label: '领导职位', placeholder: '例如：部门总监' },
      backup_colleague: { label: '工作交接同事', placeholder: '协助顶岗的同事' },
      leave_duration: { label: '请假天数', placeholder: '例如：2 天、1 周' },
      start_date: { label: '开始休假日期', placeholder: '开始日期' },
      end_date: { label: '结束与返岗日期', placeholder: '返岗日期' },
      leave_reason: {
        label: '请假事由',
        optionsLabels: ['正常年假', '病假 / 就医', '个人家庭事务'],
      },
      handover_plan: { label: '工作交接安排', placeholder: '简述已安排好的工作' },
      emergency_contact: { label: '紧急联系方式', placeholder: '手机号或即时通讯账号' },
    },
  },
};
