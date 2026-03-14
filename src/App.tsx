import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight, Building, Clock, DollarSign, AlertTriangle, TrendingUp, Users, Target, Layers, Zap, Globe, BookOpen, ShieldCheck, Award, ExternalLink } from 'lucide-react'
import './App.css'

const slides = [
  // Slide 1: Cover
  {
    id: 1,
    title: 'Agent Factory',
    component: () => (
      <div className="h-full flex flex-col justify-center items-center text-center bg-gradient-to-br from-black via-gray-900 to-black">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-8"
        >
          <h1 className="text-8xl font-bold bg-gradient-to-r from-purple-400 via-purple-500 to-purple-600 bg-clip-text text-transparent">
            Agent Factory
          </h1>
          <h2 className="text-3xl text-purple-300 font-light">
            AI-Driven Enterprise Software Automation Platform
          </h2>
          <div className="text-xl text-gray-300 space-y-2">
            <p>ITEM Platform · item.com</p>
            <p>March 2026</p>
          </div>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="text-2xl text-purple-200 italic mt-12 max-w-4xl"
          >
            "Turn a single sentence into a complete enterprise software system"
          </motion.div>
        </motion.div>
      </div>
    )
  },
  
  // Slide 2: Problem
  {
    id: 2,
    title: 'The Problem',
    component: () => (
      <div className="h-full flex flex-col justify-center bg-gradient-to-br from-black via-gray-900 to-black text-white p-16">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-12"
        >
          <h1 className="text-6xl font-bold text-center bg-gradient-to-r from-purple-400 to-purple-600 bg-clip-text text-transparent">
            The Problem
          </h1>
          
          <div className="grid grid-cols-2 gap-12">
            <div className="space-y-8">
              <div className="space-y-4">
                <div className="flex items-center space-x-4">
                  <DollarSign className="text-red-400" size={48} />
                  <div>
                    <h3 className="text-2xl font-semibold">$600B+ Annual Spend</h3>
                    <p className="text-gray-300">Global enterprise custom software development</p>
                  </div>
                </div>
              </div>
              
              <div className="space-y-4">
                <div className="flex items-center space-x-4">
                  <Clock className="text-red-400" size={48} />
                  <div>
                    <h3 className="text-2xl font-semibold">6-18 Months</h3>
                    <p className="text-gray-300">Average development cycle, $500K-$2M cost</p>
                  </div>
                </div>
              </div>
              
              <div className="space-y-4">
                <div className="flex items-center space-x-4">
                  <AlertTriangle className="text-red-400" size={48} />
                  <div>
                    <h3 className="text-2xl font-semibold">70% Failure Rate</h3>
                    <p className="text-gray-300">Projects over budget or delayed</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="space-y-6">
              <h3 className="text-3xl font-semibold text-purple-300">Logistics Industry Pain Points</h3>
              <div className="grid grid-cols-1 gap-4">
                {[
                  { icon: TrendingUp, text: "开发慢 / Slow Development" },
                  { icon: DollarSign, text: "成本高 / High Cost" },
                  { icon: AlertTriangle, text: "质量不稳定 / Unstable Quality" },
                  { icon: Building, text: "难以复用 / Hard to Reuse" },
                  { icon: Users, text: "维护困难 / Difficult Maintenance" }
                ].map(({ icon: Icon, text }, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.2, duration: 0.5 }}
                    className="flex items-center space-x-4 bg-gray-800/50 p-4 rounded-lg"
                  >
                    <Icon className="text-purple-400" size={32} />
                    <span className="text-lg">{text}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    )
  },

  // Slide 3: Vision
  {
    id: 3,
    title: 'The Vision',
    component: () => (
      <div className="h-full flex flex-col justify-center bg-gradient-to-br from-black via-gray-900 to-black text-white p-16">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-16"
        >
          <h1 className="text-6xl font-bold text-center bg-gradient-to-r from-purple-400 to-purple-600 bg-clip-text text-transparent">
            The Vision
          </h1>
          
          <div className="flex items-center justify-between">
            <motion.div
              initial={{ opacity: 0, x: -100 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="bg-gray-800/50 p-8 rounded-xl border border-purple-500/30"
            >
              <h3 className="text-2xl font-semibold text-purple-300 mb-4">Input</h3>
              <p className="text-xl italic text-gray-200">
                "我需要一个物流调度管理系统"
              </p>
            </motion.div>
            
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              className="text-6xl text-purple-400"
            >
              →
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.9, duration: 0.8 }}
              className="bg-gray-800/50 p-8 rounded-xl border border-purple-500/30"
            >
              <h3 className="text-2xl font-semibold text-purple-300 mb-4">Output</h3>
              <div className="space-y-2 text-lg text-gray-200">
                <p>✓ Complete Enterprise System</p>
                <p>✓ Code + UI + Database + API</p>
                <p>✓ Deployment + Documentation</p>
              </div>
            </motion.div>
          </div>
          
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2, duration: 0.8 }}
            className="text-center"
          >
            <div className="text-xl text-purple-200">
              From a single sentence to a complete enterprise software system
            </div>
          </motion.div>
        </motion.div>
      </div>
    )
  },

  // Slide 4: Architecture
  {
    id: 4,
    title: 'Architecture',
    component: () => (
      <div className="h-full flex flex-col justify-center bg-gradient-to-br from-black via-gray-900 to-black text-white p-16">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-12"
        >
          <h1 className="text-6xl font-bold text-center bg-gradient-to-r from-purple-400 to-purple-600 bg-clip-text text-transparent">
            Core Architecture
          </h1>
          
          <div className="space-y-8">
            {[
              {
                title: "Ontology Knowledge Base",
                subtitle: "企业知识图谱层",
                items: [
                  "Source Code, Wiki, Docs, DB → Ontology 抽取",
                  "Competency Questions 驱动的业务知识补全",
                  "参考: Palantir Foundry, CQ 方法论, NeOn Methodology"
                ],
                color: "from-blue-500 to-blue-600"
              },
              {
                title: "Agent Factory (IDE + MarketPlace)",
                subtitle: "工厂层",
                items: [
                  "IDE: 基于知识 + LLM 自动生成行业 Agents",
                  "MarketPlace: Agent 展示/定价($1-$10)/标签分类/雇佣",
                  "SDD → Prompt/PRD/MD → CI/CD 自动部署"
                ],
                color: "from-purple-500 to-purple-600"
              },
              {
                title: "Runtime Platform",
                subtitle: "统一运行层",
                items: [
                  "Atlas Portal（入口）→ Job Agency（调度）→ Agent 执行环境",
                  "Token/RBAC/监控/灾备/Performance/安全",
                  "项目实例: HRM / Drayage / WMS"
                ],
                color: "from-green-500 to-green-600"
              }
            ].map((layer, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.3, duration: 0.6 }}
                className={`bg-gradient-to-r ${layer.color} p-6 rounded-xl text-white`}
              >
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="text-2xl font-bold">{layer.title}</h3>
                    <p className="text-lg opacity-90">{layer.subtitle}</p>
                  </div>
                  <Layers size={48} />
                </div>
                <ul className="space-y-2">
                  {layer.items.map((item, i) => (
                    <li key={i} className="flex items-start space-x-2">
                      <span className="text-white/80 mt-1">•</span>
                      <span className="text-sm">{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    )
  },

  // Slide 5: Key Innovations
  {
    id: 5,
    title: 'Key Innovations',
    component: () => (
      <div className="h-full flex flex-col justify-center bg-gradient-to-br from-black via-gray-900 to-black text-white p-16">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-12"
        >
          <h1 className="text-6xl font-bold text-center bg-gradient-to-r from-purple-400 to-purple-600 bg-clip-text text-transparent">
            Key Innovations
          </h1>
          
          <div className="grid grid-cols-2 gap-8">
            {[
              {
                title: "Ontology-Driven",
                description: "不是通用代码生成，深度理解行业领域",
                icon: BookOpen
              },
              {
                title: "Agent as a Service (AaaS)",
                description: "雇佣隐喻：Agent 被创建/挂牌/雇佣/成为员工",
                icon: Users
              },
              {
                title: "AutoDev Pipeline",
                description: "三套方法论融合: Karpathy AutoResearch, Kiro SDD, OpenAI Harness Engineering",
                icon: Zap
              },
              {
                title: "AgentHub Architecture",
                description: "DAG 版本管理 + Message Board 协作",
                icon: Globe
              }
            ].map((innovation, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.2, duration: 0.6 }}
                className="bg-gray-800/50 p-8 rounded-xl border border-purple-500/30 hover:border-purple-400/60 transition-colors"
              >
                <div className="flex items-center space-x-4 mb-4">
                  <innovation.icon className="text-purple-400" size={48} />
                  <h3 className="text-2xl font-bold text-purple-300">{innovation.title}</h3>
                </div>
                <p className="text-gray-200 leading-relaxed">{innovation.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    )
  },

  // Slide 6: Methodology
  {
    id: 6,
    title: 'Methodology',
    component: () => (
      <div className="h-full flex flex-col justify-center bg-gradient-to-br from-black via-gray-900 to-black text-white p-16">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-12"
        >
          <h1 className="text-6xl font-bold text-center bg-gradient-to-r from-purple-400 to-purple-600 bg-clip-text text-transparent">
            AutoDev Methodology
          </h1>
          
          <div className="space-y-6">
            {[
              "多 LLM 多轮对话行业调研 → Blueprint",
              "Blueprint 分解 → Workflow（行业问题/方法/执行者/工具/流程/触发点）",
              "Ontology 呈现 → CQ 引导业务专家补全知识",
              "业务建模 → 抽取业务对象和关系",
              "自动编码 → 基于 PRD 自动生成 → 测试 → 部署"
            ].map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.3, duration: 0.6 }}
                className="flex items-center space-x-6"
              >
                <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-r from-purple-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-xl">
                  {index + 1}
                </div>
                <div className="bg-gray-800/50 p-6 rounded-lg border border-purple-500/30 flex-1">
                  <p className="text-lg">{step}</p>
                </div>
                {index < 4 && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: (index + 1) * 0.3, duration: 0.3 }}
                    className="text-2xl text-purple-400 transform rotate-90"
                  >
                    ↓
                  </motion.div>
                )}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    )
  },

  // Slide 7: Roadmap
  {
    id: 7,
    title: 'Implementation Roadmap',
    component: () => (
      <div className="h-full flex flex-col justify-center bg-gradient-to-br from-black via-gray-900 to-black text-white p-16">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-12"
        >
          <h1 className="text-6xl font-bold text-center bg-gradient-to-r from-purple-400 to-purple-600 bg-clip-text text-transparent">
            7-Step Implementation Roadmap
          </h1>
          
          <div className="grid grid-cols-1 gap-4">
            {[
              "企业数据盘点（DB/API/Kafka/文档）",
              "DataHub 导入 & 自动发现（表结构/血缘/注释）",
              "AI 自动建模（Ontology v0.1 → OntologyBlueprint.json）",
              "人工校正（Ontology v1.0 → ActionTypes）",
              "存入 Neo4j（Ontology v2.0 → GraphRAG）",
              "上线 AI Agents（WMS/YMS/OMS/Exception/CS Agent）",
              "体系化治理（Enterprise Brain）"
            ].map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.2, duration: 0.6 }}
                className="flex items-center space-x-6 group"
              >
                <div className="flex-shrink-0 w-16 h-16 bg-gradient-to-r from-purple-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-xl group-hover:scale-110 transition-transform">
                  {index + 1}
                </div>
                <div className="bg-gray-800/50 p-6 rounded-lg border border-purple-500/30 flex-1 group-hover:border-purple-400/60 transition-colors">
                  <p className="text-lg">{step}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    )
  },

  // Slide 8: Competitive Moats
  {
    id: 8,
    title: 'Competitive Moats',
    component: () => (
      <div className="h-full flex flex-col justify-center bg-gradient-to-br from-black via-gray-900 to-black text-white p-16">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-12"
        >
          <h1 className="text-6xl font-bold text-center bg-gradient-to-r from-purple-400 to-purple-600 bg-clip-text text-transparent">
            Competitive Moats
          </h1>
          
          <div className="grid grid-cols-2 gap-8">
            {[
              {
                emoji: "🏗️",
                title: "行业 Ontology 积累",
                description: "每次部署都增强行业知识图谱，竞争对手无法复制"
              },
              {
                emoji: "🔄",
                title: "Autoresearch 自进化",
                description: "Agent 自主迭代优化，持续降低错误率"
              },
              {
                emoji: "🧩",
                title: "MarketPlace 网络效应",
                description: "Agent 越多 → 用户越多 → 知识越丰富 → Agent 越好"
              },
              {
                emoji: "🔒",
                title: "企业数据壁垒",
                description: "深度接入客户内部系统，切换成本极高"
              },
              {
                emoji: "📐",
                title: "Spec-Driven 质量",
                description: "不是\"AI 生成一把\"，而是有规范、可验证、可追溯"
              },
              {
                emoji: "🧠",
                title: "双向知识反馈",
                description: "Ontology KB ← Agent 运行反馈 → 持续演进"
              }
            ].map((moat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.2, duration: 0.6 }}
                className="bg-gray-800/50 p-8 rounded-xl border border-purple-500/30 hover:border-purple-400/60 transition-all hover:scale-105"
              >
                <div className="text-4xl mb-4">{moat.emoji}</div>
                <h3 className="text-2xl font-bold text-purple-300 mb-4">{moat.title}</h3>
                <p className="text-gray-200 leading-relaxed">{moat.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    )
  },

  // Slide 9: Technology References
  {
    id: 9,
    title: 'Technology References',
    component: () => (
      <div className="h-full flex flex-col justify-center bg-gradient-to-br from-black via-gray-900 to-black text-white p-16">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-12"
        >
          <h1 className="text-6xl font-bold text-center bg-gradient-to-r from-purple-400 to-purple-600 bg-clip-text text-transparent">
            Technology References
          </h1>
          
          <div className="grid grid-cols-2 gap-8">
            {[
              {
                title: "Karpathy Autoresearch",
                description: "自主 ML 研究（700+ 实验/2天）"
              },
              {
                title: "Karpathy AgentHub",
                description: "Agent-first 协作平台（DAG + Message Board）"
              },
              {
                title: "OpenAI Harness Engineering",
                description: "AI 驱动开发环境设计"
              },
              {
                title: "Kiro SDD",
                description: "AWS 的 Spec-Driven Development"
              },
              {
                title: "Palantir Foundry Ontology",
                description: "企业知识图谱参考"
              },
              {
                title: "OpenClaw",
                description: "Agent 运行时基础设施参考"
              }
            ].map((ref, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.2, duration: 0.6 }}
                className="bg-gray-800/50 p-8 rounded-xl border border-purple-500/30 hover:border-purple-400/60 transition-all hover:scale-105"
              >
                <div className="flex items-center space-x-4 mb-4">
                  <BookOpen className="text-purple-400" size={32} />
                  <h3 className="text-2xl font-bold text-purple-300">{ref.title}</h3>
                </div>
                <p className="text-gray-200 leading-relaxed">{ref.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    )
  },

  // Slide 10: Proven Results
  {
    id: 10,
    title: 'Proven Results',
    component: () => (
      <div className="h-full flex flex-col justify-center bg-gradient-to-br from-black via-gray-900 to-black text-white p-16">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-12"
        >
          <h1 className="text-6xl font-bold text-center bg-gradient-to-r from-purple-400 to-purple-600 bg-clip-text text-transparent">
            Proven Results
          </h1>
          
          <div className="grid grid-cols-1 gap-8">
            {[
              {
                title: "Inventory Count Module",
                date: "2026-03-10",
                stats: "69 files, 2500+ line PRD, GitHub Pages deployed",
                description: "Dashboard + 盘点管理 + AI 决策引擎 + PWA 手持端",
                link: "https://tommyyula.github.io/inventory-count/"
              },
              {
                title: "Ontology Miner v2",
                date: "2026-03-12",
                stats: "57 files, 3260 line PRD, 6 大升级",
                description: "11 步本体挖掘 + 多 Agent 辩论 + 6 种图可视化",
                link: "https://tommyyula.github.io/ontology-miner/"
              },
              {
                title: "Smart Label Studio",
                date: "2026-03-13",
                stats: "61 files, 7 种题型 + IAA 统计",
                description: "智能标注平台",
                link: "https://tommyyula.github.io/smart-label/"
              }
            ].map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.3, duration: 0.6 }}
                className="bg-gray-800/50 p-8 rounded-xl border border-purple-500/30 hover:border-purple-400/60 transition-all"
              >
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-4 mb-4">
                      <Award className="text-purple-400" size={32} />
                      <div>
                        <h3 className="text-2xl font-bold text-purple-300">{project.title}</h3>
                        <p className="text-gray-400">{project.date}</p>
                      </div>
                    </div>
                    <p className="text-lg text-gray-200 mb-2">{project.stats}</p>
                    <p className="text-gray-300">{project.description}</p>
                  </div>
                  <div className="flex items-center space-x-2 text-purple-400 hover:text-purple-300 transition-colors">
                    <ExternalLink size={20} />
                    <span className="text-sm">{project.link.split('/').pop()}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    )
  },

  // Slide 11: Pilot Projects
  {
    id: 11,
    title: 'AaaS Pilot Projects',
    component: () => (
      <div className="h-full flex flex-col justify-center bg-gradient-to-br from-black via-gray-900 to-black text-white p-16">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-12"
        >
          <h1 className="text-6xl font-bold text-center bg-gradient-to-r from-purple-400 to-purple-600 bg-clip-text text-transparent">
            AaaS Pilot Projects
          </h1>
          
          <div className="grid grid-cols-3 gap-12">
            {[
              {
                title: "HRM",
                subtitle: "90% 行业标准 + 10% Amazon 流程参考",
                description: "排班/考勤/KPI/合规, 6 Agent 协作编排",
                color: "from-blue-500 to-blue-600"
              },
              {
                title: "Drayage",
                subtitle: "90% 行业标准 + 10% 客户定制",
                description: "短驳调度/位置监控/路线优化",
                color: "from-purple-500 to-purple-600"
              },
              {
                title: "WMS",
                subtitle: "10% 行业经验 + 90% ITEM Knowledge Base",
                description: "仓库管理/任务调度/库存优化",
                color: "from-green-500 to-green-600"
              }
            ].map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.3, duration: 0.6 }}
                className={`bg-gradient-to-br ${project.color} p-8 rounded-2xl text-white hover:scale-105 transition-transform`}
              >
                <div className="text-center space-y-6">
                  <div className="w-24 h-24 mx-auto bg-white/20 rounded-full flex items-center justify-center">
                    <Target size={48} />
                  </div>
                  <div>
                    <h3 className="text-3xl font-bold mb-2">{project.title}</h3>
                    <p className="text-lg opacity-90 mb-4">{project.subtitle}</p>
                    <p className="text-sm opacity-80">{project.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    )
  },

  // Slide 12: Team
  {
    id: 12,
    title: 'Team',
    component: () => (
      <div className="h-full flex flex-col justify-center bg-gradient-to-br from-black via-gray-900 to-black text-white p-16">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-12"
        >
          <h1 className="text-6xl font-bold text-center bg-gradient-to-r from-purple-400 to-purple-600 bg-clip-text text-transparent">
            Our Team
          </h1>
          
          <div className="space-y-8">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="bg-gray-800/50 p-8 rounded-xl border border-purple-500/30"
            >
              <div className="flex items-center space-x-6">
                <div className="w-20 h-20 bg-gradient-to-r from-purple-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-2xl">
                  TY
                </div>
                <div>
                  <h3 className="text-3xl font-bold text-purple-300">Tom Yu</h3>
                  <p className="text-xl text-gray-300">CTO & CIO, 20+ years logistics tech</p>
                </div>
              </div>
            </motion.div>
            
            <div className="grid grid-cols-2 gap-8">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6, duration: 0.6 }}
                className="bg-gray-800/50 p-6 rounded-xl border border-purple-500/30"
              >
                <h4 className="text-2xl font-semibold text-purple-300 mb-4">Ontology KB Team</h4>
                <div className="space-y-2">
                  <p className="text-lg">LingGe + Quinn</p>
                </div>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.9, duration: 0.6 }}
                className="bg-gray-800/50 p-6 rounded-xl border border-purple-500/30"
              >
                <h4 className="text-2xl font-semibold text-purple-300 mb-4">Agent Factory Team</h4>
                <div className="space-y-2">
                  <p className="text-lg">Eason + Torin + MingZhe + Ren</p>
                </div>
              </motion.div>
            </div>
            
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2, duration: 0.6 }}
              className="bg-gray-800/50 p-6 rounded-xl border border-purple-500/30 text-center"
            >
              <h4 className="text-2xl font-semibold text-purple-300 mb-2">技术基座</h4>
              <p className="text-xl text-gray-300">OpenClaw architecture + ITEM Platform</p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    )
  },

  // Slide 13: Contact
  {
    id: 13,
    title: 'Contact',
    component: () => (
      <div className="h-full flex flex-col justify-center bg-gradient-to-br from-black via-gray-900 to-black text-white p-16">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-12 text-center"
        >
          <h1 className="text-6xl font-bold bg-gradient-to-r from-purple-400 to-purple-600 bg-clip-text text-transparent">
            Contact Us
          </h1>
          
          <div className="grid grid-cols-2 gap-12">
            {[
              {
                title: "ITEM Platform",
                link: "item.com",
                description: "Main platform"
              },
              {
                title: "Atlas Demo",
                link: "atlas.item.com",
                description: "AI Agent demonstration"
              },
              {
                title: "Architecture",
                link: "atlas-arch-en.vercel.app",
                description: "Technical architecture"
              },
              {
                title: "Agent Factory Demos",
                link: "tommyyula.github.io",
                description: "Live project examples"
              }
            ].map((contact, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.2, duration: 0.6 }}
                className="bg-gray-800/50 p-8 rounded-xl border border-purple-500/30 hover:border-purple-400/60 transition-all hover:scale-105"
              >
                <div className="flex items-center justify-center space-x-4 mb-4">
                  <ExternalLink className="text-purple-400" size={32} />
                  <h3 className="text-2xl font-bold text-purple-300">{contact.title}</h3>
                </div>
                <p className="text-xl text-gray-200 mb-2">{contact.link}</p>
                <p className="text-gray-400">{contact.description}</p>
              </motion.div>
            ))}
          </div>
          
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 0.8 }}
            className="text-2xl text-purple-200 mt-16"
          >
            Ready to transform your enterprise with Agent Factory?
          </motion.div>
        </motion.div>
      </div>
    )
  }
]

function App() {
  const [currentSlide, setCurrentSlide] = useState(0)

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'ArrowLeft') {
        setCurrentSlide(prev => Math.max(0, prev - 1))
      } else if (event.key === 'ArrowRight') {
        setCurrentSlide(prev => Math.min(slides.length - 1, prev + 1))
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  const nextSlide = () => {
    setCurrentSlide(prev => Math.min(slides.length - 1, prev + 1))
  }

  const prevSlide = () => {
    setCurrentSlide(prev => Math.max(0, prev - 1))
  }

  const goToSlide = (index: number) => {
    setCurrentSlide(index)
  }

  return (
    <div className="relative h-screen w-screen bg-black overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentSlide}
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -100 }}
          transition={{ duration: 0.5 }}
          className="absolute inset-0"
        >
          {slides[currentSlide].component()}
        </motion.div>
      </AnimatePresence>

      {/* Navigation buttons */}
      {currentSlide > 0 && (
        <button
          onClick={prevSlide}
          className="absolute left-8 top-1/2 transform -translate-y-1/2 text-white hover:text-purple-400 transition-colors z-10"
        >
          <ChevronLeft size={48} />
        </button>
      )}

      {currentSlide < slides.length - 1 && (
        <button
          onClick={nextSlide}
          className="absolute right-8 top-1/2 transform -translate-y-1/2 text-white hover:text-purple-400 transition-colors z-10"
        >
          <ChevronRight size={48} />
        </button>
      )}

      {/* Progress indicators */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-2 z-10">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              index === currentSlide 
                ? 'bg-purple-500 scale-125' 
                : 'bg-gray-600 hover:bg-gray-400'
            }`}
          />
        ))}
      </div>

      {/* Slide counter */}
      <div className="absolute bottom-8 right-8 text-white text-lg z-10">
        {currentSlide + 1}/{slides.length}
      </div>
    </div>
  )
}

export default App