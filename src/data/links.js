// 我收藏的网站：新增一条就往对应分类的 items 里加一行 { name, url }；同一资源的其他入口写进 extra。
export const linkCategories = [
  {
    "id": "cat-1",
    "title": "计算机基础",
    "items": [
      {
        "name": "CS50x",
        "url": "https://cs50.harvard.edu/x/",
        "extra": [
          {
            "name": "edX 入口",
            "url": "https://www.edx.org/cs50"
          }
        ]
      },
      {
        "name": "The Missing Semester of Your CS Education",
        "url": "https://missing.csail.mit.edu/",
        "extra": [
          {
            "name": "中文翻译",
            "url": "https://missing-semester-cn.github.io/"
          }
        ]
      },
      {
        "name": "你缺失的那门计算机课",
        "url": "https://www.criwits.top/missing/"
      },
      {
        "name": "深入理解计算机系统（CSAPP）",
        "url": "http://csapp.cs.cmu.edu/"
      },
      {
        "name": "Writing an OS in Rust",
        "url": "https://os.phil-opp.com/"
      },
      {
        "name": "CS 自学指南",
        "url": "https://csdiy.wiki/"
      },
      {
        "name": "自学是门手艺",
        "url": "https://github.com/xiaolai/the-craft-of-selfteaching"
      },
      {
        "name": "TypingClub",
        "url": "https://www.typingclub.com/"
      },
      {
        "name": "dazidazi",
        "url": "https://dazidazi.com/"
      },
      {
        "name": "KeyCombiner",
        "url": "https://keycombiner.com/"
      }
    ]
  },
  {
    "id": "cat-2",
    "title": "数学",
    "items": [
      {
        "name": "MIT 18.06SC 线性代数",
        "url": "https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/"
      },
      {
        "name": "Immersive Math",
        "url": "https://immersivemath.com/ila/index.html"
      },
      {
        "name": "3D Math Primer for Graphics and Game Development",
        "url": "https://gamemath.com/book/"
      },
      {
        "name": "Maths, CS & AI Compendium",
        "url": "https://github.com/HenryNdubuaku/maths-cs-ai-compendium"
      }
    ]
  },
  {
    "id": "cat-3",
    "title": "Python 与工程实践",
    "items": [
      {
        "name": "Python 官方教程",
        "url": "https://docs.python.org/zh-cn/3/tutorial/"
      },
      {
        "name": "虚拟环境和包",
        "url": "https://docs.python.org/zh-cn/3/tutorial/venv.html"
      },
      {
        "name": "argparse 教程",
        "url": "https://docs.python.org/zh-cn/3/howto/argparse.html"
      },
      {
        "name": "菜鸟教程：Python3",
        "url": "https://www.runoob.com/python3/python3-tutorial.html",
        "extra": [
          {
            "name": "venv",
            "url": "https://www.runoob.com/python3/python-venv.html"
          }
        ]
      },
      {
        "name": "Python 进阶",
        "url": "https://python-advanced.qiwihui.com/zh-cn/latest/"
      },
      {
        "name": "NumPy 快速入门",
        "url": "https://numpy.org/doc/stable/user/quickstart.html",
        "extra": [
          {
            "name": "NumPy 是什么",
            "url": "https://numpy.org/doc/stable/user/whatisnumpy.html"
          }
        ]
      },
      {
        "name": "SciPy 用户指南",
        "url": "https://docs.scipy.org/doc/scipy/tutorial/index.html"
      },
      {
        "name": "Python 打包用户指南：打包项目",
        "url": "https://packaging.python.org/en/latest/tutorials/packaging-projects/"
      },
      {
        "name": "如何构建你的第一个 Python 包",
        "url": "https://www.freecodecamp.org/chinese/news/build-your-first-python-package/"
      },
      {
        "name": "尝试开发一个自己的 Python 库",
        "url": "https://asa-blog.netlify.app/p/python-pkg/"
      },
      {
        "name": "Hydra",
        "url": "https://hydra.cc/docs/intro/",
        "extra": [
          {
            "name": "Hydra 使用指北",
            "url": "https://www.cnblogs.com/luohenyueji/p/19444783"
          }
        ]
      },
      {
        "name": "OmegaConf",
        "url": "https://omegaconf.readthedocs.io/en/latest/"
      },
      {
        "name": "jsonargparse",
        "url": "https://jsonargparse.readthedocs.io/en/latest/"
      },
      {
        "name": "LightningCLI",
        "url": "https://lightning.ai/docs/pytorch/stable/cli/lightning_cli.html"
      },
      {
        "name": "用 Lightning + Hydra + wandb 搭建实验代码",
        "url": "https://zerebom.hatenablog.com/entry/2020/12/11/174527"
      },
      {
        "name": "yaml.info：引号写法",
        "url": "https://www.yaml.info/learn/quote.html"
      },
      {
        "name": "YAML 新手入门教程",
        "url": "https://jasonai.me/blog/yaml-frontmatter-ai-prompts-guide/"
      },
      {
        "name": "The Good Research Code Handbook",
        "url": "https://goodresearch.dev/"
      },
      {
        "name": "Research Software Engineering with Python",
        "url": "https://third-bit.com/py-rse/"
      }
    ]
  },
  {
    "id": "cat-4",
    "title": "C / C++",
    "items": [
      {
        "name": "菜鸟教程：C++",
        "url": "https://www.runoob.com/cplusplus/cpp-tutorial.html"
      },
      {
        "name": "VS Code：在 Linux 上使用 C++",
        "url": "https://code.visualstudio.com/docs/cpp/config-linux"
      },
      {
        "name": "Ubuntu C++ 开发环境配置指南",
        "url": "https://blog.mikihands.com/en/whitedec/2025/4/15/ubuntu-cpp-dev-setup-vscode/"
      },
      {
        "name": "An Introduction to Modern CMake",
        "url": "https://cliutils.gitlab.io/modern-cmake/"
      },
      {
        "name": "Eigen",
        "url": "https://libeigen.gitlab.io/",
        "extra": [
          {
            "name": "文档",
            "url": "https://libeigen.gitlab.io/eigen/docs-nightly/"
          }
        ]
      }
    ]
  },
  {
    "id": "cat-5",
    "title": "Git 与 Linux",
    "items": [
      {
        "name": "Pro Git",
        "url": "https://git-scm.com/book/en/v2",
        "extra": [
          {
            "name": "中文版",
            "url": "https://git-scm.com/book/zh/v2"
          }
        ]
      },
      {
        "name": "Git 官方文档",
        "url": "https://git-scm.com/docs",
        "extra": [
          {
            "name": "速查表",
            "url": "https://git-scm.com/cheat-sheet.pdf"
          }
        ]
      },
      {
        "name": "图解 Git",
        "url": "http://marklodato.github.io/visual-git-guide/index-zh-cn.html"
      },
      {
        "name": "Version Control with Git",
        "url": "https://swcarpentry.github.io/git-novice/"
      },
      {
        "name": "GitHub 文档：开始使用",
        "url": "https://docs.github.com/zh/get-started/start-your-journey"
      },
      {
        "name": "GitHub Skills",
        "url": "https://learn.github.com/skills"
      },
      {
        "name": "GitHub Education",
        "url": "https://education.github.com/learner/learn"
      },
      {
        "name": "Shields.io",
        "url": "https://shields.io/badges"
      },
      {
        "name": "The Linux Command Line",
        "url": "https://linuxcommand.org/tlcl.php"
      },
      {
        "name": "Ubuntu 服务器文档：终端入门",
        "url": "https://ubuntu.com/server/docs/tutorial/welcome-to-the-terminal/"
      },
      {
        "name": "Ubuntu 桌面文档：教程",
        "url": "https://ubuntu.com/desktop/docs/en/26.04/tutorial/"
      },
      {
        "name": "在 Ubuntu 上安装 Docker Engine",
        "url": "https://docs.docker.com/engine/install/ubuntu/"
      },
      {
        "name": "Zsh 与 oh-my-zsh 配置",
        "url": "https://www.haoyep.com/posts/zsh-config-oh-my-zsh/",
        "extra": [
          {
            "name": "另一篇",
            "url": "https://sysin.org/blog/linux-zsh/"
          }
        ]
      }
    ]
  },
  {
    "id": "cat-6",
    "title": "机器学习与深度学习",
    "items": [
      {
        "name": "机器学习（西瓜书）",
        "url": "https://cs.nju.edu.cn/zhouzh/zhouzh.files/publication/MLbook2016.htm",
        "extra": [
          {
            "name": "南瓜书",
            "url": "https://github.com/datawhalechina/pumpkin-book"
          }
        ]
      },
      {
        "name": "深度学习入门：基于 Python 的理论与实现（鱼书）",
        "url": "https://github.com/oreilly-japan/deep-learning-from-scratch"
      },
      {
        "name": "动手学深度学习",
        "url": "https://zh.d2l.ai/",
        "extra": [
          {
            "name": "视频课程",
            "url": "https://www.bilibili.com/video/BV1if4y147hS"
          }
        ]
      },
      {
        "name": "可解释机器学习",
        "url": "https://christophm.github.io/interpretable-ml-book/"
      },
      {
        "name": "Made With ML",
        "url": "https://madewithml.com/"
      },
      {
        "name": "deep-learning-notes",
        "url": "https://jshn9515.github.io/deep-learning-notes/zh/index.html"
      },
      {
        "name": "Transformer 学习 Wiki",
        "url": "https://transformer.jadew.top/#/home"
      },
      {
        "name": "colah's blog",
        "url": "https://colah.github.io/"
      },
      {
        "name": "Andrej Karpathy blog",
        "url": "https://karpathy.github.io/"
      },
      {
        "name": "AI Summer",
        "url": "https://theaisummer.com/"
      },
      {
        "name": "ICLR 2026 论文集中文导读",
        "url": "https://jenniferzhao0531.github.io/ICLR2026-Guide-CN/"
      },
      {
        "name": "CNN Explainer",
        "url": "https://poloclub.github.io/cnn-explainer/"
      },
      {
        "name": "A Gentle Introduction to Graph Neural Networks",
        "url": "https://distill.pub/2021/gnn-intro/"
      },
      {
        "name": "Datawhale",
        "url": "https://www.datawhale.cn/"
      }
    ]
  },
  {
    "id": "cat-7",
    "title": "计算机视觉",
    "items": [
      {
        "name": "OpenCV 计算机视觉开发实践：基于 Python",
        "url": "https://www.tup.com.cn/bookscenter/book_11035601.html"
      },
      {
        "name": "Computer Vision: Algorithms and Applications（第 2 版）",
        "url": "https://szeliski.org/Book/"
      },
      {
        "name": "CS231A: Computer Vision, From 3D Reconstruction to Recognition",
        "url": "https://web.stanford.edu/class/cs231a/course_notes.html"
      },
      {
        "name": "OpenCV：相机标定",
        "url": "https://docs.opencv.org/4.x/dc/dbb/tutorial_py_calibration.html"
      },
      {
        "name": "Open3D：RGBD 图像",
        "url": "https://www.open3d.org/docs/latest/tutorial/geometry/rgbd_image.html",
        "extra": [
          {
            "name": "重建系统",
            "url": "https://www.open3d.org/docs/release/tutorial/reconstruction_system/index.html"
          }
        ]
      }
    ]
  },
  {
    "id": "cat-8",
    "title": "医学影像",
    "items": [
      {
        "name": "SimpleITK",
        "url": "https://simpleitk.readthedocs.io/",
        "extra": [
          {
            "name": "SimpleITK Notebooks",
            "url": "https://insightsoftwareconsortium.github.io/SimpleITK-Notebooks/"
          }
        ]
      },
      {
        "name": "NiBabel",
        "url": "https://nipy.org/nibabel/"
      },
      {
        "name": "MONAI",
        "url": "https://monai.io/",
        "extra": [
          {
            "name": "文档",
            "url": "https://docs.monai.io/en/stable/"
          }
        ]
      },
      {
        "name": "3D Slicer 培训资料",
        "url": "https://training.slicer.org/",
        "extra": [
          {
            "name": "Slicer Wiki 培训页",
            "url": "https://www.slicer.org/wiki/Documentation/Nightly/Training"
          }
        ]
      },
      {
        "name": "ITK-SNAP",
        "url": "http://www.itksnap.org/"
      },
      {
        "name": "VTK 文档",
        "url": "https://vtk.org/documentation/",
        "extra": [
          {
            "name": "VTK Examples",
            "url": "https://examples.vtk.org/site/"
          }
        ]
      },
      {
        "name": "PyVista",
        "url": "https://docs.pyvista.org/",
        "extra": [
          {
            "name": "教程",
            "url": "https://tutorial.pyvista.org/"
          }
        ]
      },
      {
        "name": "Mayavi",
        "url": "https://docs.enthought.com/mayavi/mayavi/"
      },
      {
        "name": "DICOM Library",
        "url": "https://www.dicomlibrary.com/"
      },
      {
        "name": "TotalSegmentator",
        "url": "https://totalsegmentator.com/"
      },
      {
        "name": "Health AI Developer Foundations",
        "url": "https://developers.google.com/health-ai-developer-foundations"
      },
      {
        "name": "MedRAX",
        "url": "https://bowang-lab.github.io/MedRAX/"
      }
    ]
  },
  {
    "id": "cat-9",
    "title": "计算机图形学",
    "items": [
      {
        "name": "计算机图形学基础（清华大学）",
        "url": "https://cg.cs.tsinghua.edu.cn/course/resource.htm"
      },
      {
        "name": "CS 184/284A（UC Berkeley）",
        "url": "https://cs184.eecs.berkeley.edu/sp25/"
      },
      {
        "name": "什么是计算机图形学",
        "url": "http://staff.ustc.edu.cn/~lgliu/Resources/CG/What_is_CG.htm"
      },
      {
        "name": "LearnOpenGL",
        "url": "https://learnopengl.com/",
        "extra": [
          {
            "name": "中文翻译",
            "url": "https://learnopengl-cn.github.io/"
          }
        ]
      },
      {
        "name": "Ray Tracing in One Weekend 系列",
        "url": "https://raytracing.github.io/"
      },
      {
        "name": "Scratchapixel",
        "url": "https://www.scratchapixel.com/"
      },
      {
        "name": "Computer Graphics from Scratch",
        "url": "https://www.gabrielgambetta.com/computer-graphics-from-scratch/"
      },
      {
        "name": "Paul Bourke：Geometry",
        "url": "https://paulbourke.net/geometry/"
      },
      {
        "name": "Godot：你的第一个 3D 游戏",
        "url": "https://docs.godotengine.org/en/stable/getting_started/first_3d_game/index.html"
      },
      {
        "name": "楚权的世界：图形学",
        "url": "https://chuquan.me/categories/%E5%9B%BE%E5%BD%A2%E5%AD%A6/"
      },
      {
        "name": "四维计算机图形学：渲染篇",
        "url": "https://wxyhly.github.io/archives/cg4d/"
      },
      {
        "name": "图形学实验框架 Dandelion 始末（四）",
        "url": "https://greyishsong.ink/%E5%9B%BE%E5%BD%A2%E5%AD%A6%E5%AE%9E%E9%AA%8C%E6%A1%86%E6%9E%B6-Dandelion-%E5%A7%8B%E6%9C%AB%EF%BC%88%E5%9B%9B%EF%BC%89%EF%BC%9A%E6%B8%B2%E6%9F%93%E6%A8%A1%E5%BC%8F%E4%B8%8E%E8%BD%AF%E6%B8%B2%E6%9F%93%E6%B5%81%E7%A8%8B/"
      },
      {
        "name": "Meshing in a Minecraft Game",
        "url": "https://0fps.net/2012/06/30/meshing-in-a-minecraft-game/"
      },
      {
        "name": "Shadertoy",
        "url": "https://www.shadertoy.com/"
      },
      {
        "name": "Sketchfab",
        "url": "https://sketchfab.com/"
      }
    ]
  },
  {
    "id": "cat-10",
    "title": "深度学习平台与工具",
    "items": [
      {
        "name": "PyTorch",
        "url": "https://pytorch.org/"
      },
      {
        "name": "Hugging Face",
        "url": "https://huggingface.co/"
      },
      {
        "name": "ModelScope 魔搭",
        "url": "https://modelscope.cn/"
      },
      {
        "name": "飞桨 AI Studio",
        "url": "https://aistudio.baidu.com/overview"
      },
      {
        "name": "Weights & Biases",
        "url": "https://wandb.ai/"
      },
      {
        "name": "SwanLab",
        "url": "https://swanlab.cn/"
      },
      {
        "name": "Netron",
        "url": "https://netron.app/"
      },
      {
        "name": "DeepWiki",
        "url": "https://deepwiki.com/"
      },
      {
        "name": "Google Colab",
        "url": "https://colab.research.google.com/"
      },
      {
        "name": "AutoDL",
        "url": "https://www.autodl.com/"
      },
      {
        "name": "和鲸社区",
        "url": "https://www.heywhale.com/home",
        "extra": [
          {
            "name": "ModelWhale",
            "url": "https://www.modelwhale.com/"
          }
        ]
      },
      {
        "name": "HyperAI 超神经",
        "url": "https://hyper.ai/cn"
      }
    ]
  },
  {
    "id": "cat-11",
    "title": "AI 与大模型",
    "items": [
      {
        "name": "Claude Code in Action",
        "url": "https://anthropic.skilljar.com/claude-code-in-action",
        "extra": [
          {
            "name": "中文翻译",
            "url": "https://cholf5.com/claude-code-in-action/index.html"
          }
        ]
      },
      {
        "name": "Claude Academy",
        "url": "https://academy.claude.com/"
      },
      {
        "name": "Claude Code 深度教程",
        "url": "https://claudecode.tangshuang.net/tutorial/1.1%20Claude%20Code%E6%98%AF%E4%BB%80%E4%B9%88"
      },
      {
        "name": "Agent Skills",
        "url": "https://agentskills.io/home"
      },
      {
        "name": "ChatGPT Learn：构建技能",
        "url": "https://learn.chatgpt.com/docs/build-skills"
      },
      {
        "name": "Codex 教程（菜鸟教程）",
        "url": "https://www.runoob.com/codex/codex-tutorial.html"
      },
      {
        "name": "LlamaIndex",
        "url": "https://developers.llamaindex.ai/python/framework/"
      },
      {
        "name": "Google AI Studio",
        "url": "https://aistudio.google.com/"
      },
      {
        "name": "DeepSeek 开放平台",
        "url": "https://platform.deepseek.com/"
      },
      {
        "name": "SiliconCloud（硅基流动）",
        "url": "https://cloud.siliconflow.cn/"
      },
      {
        "name": "秘塔 AI 搜索",
        "url": "https://metaso.cn/"
      }
    ]
  },
  {
    "id": "cat-12",
    "title": "文献检索与学术信息",
    "items": [
      {
        "name": "Google Scholar",
        "url": "https://scholar.google.com/"
      },
      {
        "name": "Semantic Scholar",
        "url": "https://www.semanticscholar.org/"
      },
      {
        "name": "AMiner",
        "url": "https://www.aminer.cn/"
      },
      {
        "name": "dblp",
        "url": "https://dblp.org/"
      },
      {
        "name": "PubMed",
        "url": "https://pubmed.ncbi.nlm.nih.gov/"
      },
      {
        "name": "arXiv",
        "url": "https://arxiv.org/"
      },
      {
        "name": "alphaXiv",
        "url": "https://www.alphaxiv.org/"
      },
      {
        "name": "OpenReview",
        "url": "https://openreview.net/"
      },
      {
        "name": "Hugging Face Papers",
        "url": "https://huggingface.co/papers/trending"
      },
      {
        "name": "Connected Papers",
        "url": "https://www.connectedpapers.com/"
      },
      {
        "name": "CCF Deadlines",
        "url": "https://ccfddl.top/"
      },
      {
        "name": "AI Conference Deadlines",
        "url": "https://aideadlin.es/"
      },
      {
        "name": "Conference-Acceptance-Rate",
        "url": "https://github.com/lixin4ever/Conference-Acceptance-Rate"
      },
      {
        "name": "Web of Science Master Journal List",
        "url": "https://mjl.clarivate.com/home"
      },
      {
        "name": "LetPub 期刊查询",
        "url": "https://www.letpub.com.cn/index.php?page=journalapp"
      },
      {
        "name": "JANE",
        "url": "https://jane.biosemantics.org/"
      },
      {
        "name": "ORCID",
        "url": "https://orcid.org/"
      },
      {
        "name": "Zenodo",
        "url": "https://zenodo.org/"
      }
    ]
  },
  {
    "id": "cat-13",
    "title": "文献管理与写作",
    "items": [
      {
        "name": "Zotero",
        "url": "https://www.zotero.org/",
        "extra": [
          {
            "name": "官方文档",
            "url": "https://www.zotero.org/support/"
          },
          {
            "name": "中文社区",
            "url": "https://zotero-chinese.com/"
          }
        ]
      },
      {
        "name": "PDFMathTranslate",
        "url": "https://pdf2zh.com/"
      },
      {
        "name": "DeepL 翻译",
        "url": "https://www.deepl.com/zh/translator"
      },
      {
        "name": "Overleaf",
        "url": "https://www.overleaf.com/"
      },
      {
        "name": "中国科技云 LaTeX 协同编辑",
        "url": "https://latex.cstcloud.cn/"
      },
      {
        "name": "QuillBot",
        "url": "https://quillbot.com/"
      },
      {
        "name": "Happy Figure",
        "url": "https://datawhalechina.github.io/happy-figure/"
      },
      {
        "name": "Obsidian 帮助",
        "url": "https://obsidian.md/help/",
        "extra": [
          {
            "name": "中文版",
            "url": "https://obsidian.md/zh/help"
          }
        ]
      }
    ]
  },
  {
    "id": "cat-14",
    "title": "数据集与竞赛",
    "items": [
      {
        "name": "TCIA 癌症影像档案馆",
        "url": "https://www.cancerimagingarchive.net/"
      },
      {
        "name": "PhysioNet",
        "url": "https://physionet.org/"
      },
      {
        "name": "Synapse",
        "url": "https://www.synapse.org/"
      },
      {
        "name": "OpenDataLab",
        "url": "https://opendatalab.com/"
      },
      {
        "name": "Grand Challenge",
        "url": "https://grand-challenge.org/",
        "extra": [
          {
            "name": "挑战赛列表",
            "url": "https://grand-challenge.org/challenges/"
          }
        ]
      },
      {
        "name": "MICCAI 注册挑战赛",
        "url": "https://miccai.org/index.php/special-interest-groups/challenges/miccai-registered-challenges/"
      },
      {
        "name": "Codabench",
        "url": "https://www.codabench.org/"
      },
      {
        "name": "Kaggle",
        "url": "https://www.kaggle.com/"
      },
      {
        "name": "天池",
        "url": "https://tianchi.aliyun.com/competition/"
      },
      {
        "name": "赛氪",
        "url": "https://www.saikr.com/"
      },
      {
        "name": "数学建模赛题讲评",
        "url": "https://dxs.moe.gov.cn/zx/hd/sxjm/sxjmstjp/"
      }
    ]
  },
  {
    "id": "cat-15",
    "title": "系统工具",
    "items": [
      {
        "name": "Clonezilla",
        "url": "https://clonezilla.org/",
        "extra": [
          {
            "name": "文档",
            "url": "https://clonezilla.org/clonezilla-live-doc.php"
          }
        ]
      },
      {
        "name": "GParted",
        "url": "https://gparted.org/",
        "extra": [
          {
            "name": "使用手册",
            "url": "https://gparted.org/display-doc.php?name=help-manual"
          }
        ]
      },
      {
        "name": "Rufus",
        "url": "https://rufus.ie/zh/",
        "extra": [
          {
            "name": "GitHub",
            "url": "https://github.com/pbatard/rufus"
          }
        ]
      }
    ]
  }
];
