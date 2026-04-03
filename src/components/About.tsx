import { motion } from 'framer-motion'

const About = () => {
  // 技能数据
  const skills = [
    { name: '人像摄影', level: 90 },
    { name: '风光摄影', level: 85 },
    { name: '街拍摄影', level: 80 },
    { name: '后期修图', level: 95 },
    { name: '构图设计', level: 88 },
    { name: '光影控制', level: 92 },
  ]

  return (
    <section id="about" className="py-20 relative">
      {/* 背景装饰 */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-primary/10 rounded-full filter blur-3xl transform -translate-x-1/2 -translate-y-1/2"></div>
      </div>

      <div className="container mx-auto px-4 z-10">
        <div className="text-center mb-16">
          <motion.h2 
            className="text-3xl md:text-4xl font-bold mb-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            关于我
          </motion.h2>
          <motion.div 
            className="w-20 h-1 bg-gradient-to-r from-primary to-secondary mx-auto"
            initial={{ width: 0 }}
            whileInView={{ width: 80 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          ></motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* 个人介绍 */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-2xl font-semibold mb-4 gradient-text">摄影师简介</h3>
            <p className="text-gray-300 mb-6">
              我是一名专业摄影师，拥有5年的摄影经验，专注于人像、风光和街拍摄影。我热爱通过镜头捕捉生活中的美好瞬间，用光影讲述故事。
            </p>
            <p className="text-gray-300 mb-8">
              我的作品曾在多个摄影展览中展出，并获得过行业内的认可。我相信每一张照片都有其独特的故事和情感，致力于通过我的作品传递美与感动。
            </p>
            
            <div className="grid grid-cols-2 gap-4 mb-8">
              <div>
                <div className="text-sm text-gray-400">姓名</div>
                <div className="font-medium">摄影师</div>
              </div>
              <div>
                <div className="text-sm text-gray-400">经验</div>
                <div className="font-medium">5年+</div>
              </div>
              <div>
                <div className="text-sm text-gray-400">擅长</div>
                <div className="font-medium">人像、风光、街拍</div>
              </div>
              <div>
                <div className="text-sm text-gray-400">设备</div>
                <div className="font-medium">专业单反相机</div>
              </div>
            </div>

            <a 
              href="#contact"
              className="inline-block px-6 py-2 border border-primary rounded-lg font-medium hover:bg-primary/10 transition-colors"
            >
              了解更多
            </a>
          </motion.div>

          {/* 技能展示 */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-2xl font-semibold mb-6 gradient-text">专业技能</h3>
            
            {skills.map((skill, index) => (
              <motion.div key={skill.name} className="mb-6"
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
              >
                <div className="flex justify-between mb-2">
                  <span className="text-sm font-medium">{skill.name}</span>
                  <span className="text-sm text-gray-400">{skill.level}%</span>
                </div>
                <div className="w-full bg-gray-800 rounded-full h-2">
                  <motion.div 
                    className="bg-gradient-to-r from-primary to-secondary h-2 rounded-full"
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: index * 0.1 + 0.2 }}
                  ></motion.div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default About
