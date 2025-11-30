import { Hono } from 'hono'
import { renderer } from './renderer'

const app = new Hono()

app.use(renderer)

// Main application page
app.get('/', (c) => {
  return c.render(
    <div id="app-container" class="flex min-h-screen">
      {/* Left Sidebar Navigation */}
      <aside id="sidebar" class="w-64 bg-dark-800 border-r border-dark-600 flex flex-col transition-all duration-300 ease-in-out fixed left-0 top-0 h-full z-40">
        {/* Sidebar Header */}
        <div class="p-4 border-b border-dark-600 flex items-center justify-between">
          <div id="sidebar-logo" class="flex items-center gap-3 transition-opacity duration-300">
            <div class="w-8 h-8 bg-accent-green rounded-lg flex items-center justify-center">
              <i class="fas fa-graduation-cap text-white text-sm"></i>
            </div>
            <span class="font-bold text-lg text-white">StudyAI</span>
          </div>
          <button id="collapse-btn" class="p-2 hover:bg-dark-600 rounded-lg transition-colors" title="Collapse Sidebar">
            <i class="fas fa-chevron-left text-gray-400 hover:text-white transition-colors"></i>
          </button>
        </div>

        {/* Navigation Links */}
        <nav class="flex-1 p-4">
          <ul class="space-y-2">
            <li>
              <button data-page="home" class="nav-btn w-full flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-dark-600 transition-colors text-gray-300 hover:text-white">
                <i class="fas fa-home w-5 text-center"></i>
                <span class="nav-text">Home</span>
              </button>
            </li>
            <li>
              <button data-page="study" class="nav-btn w-full flex items-center gap-3 px-4 py-3 rounded-lg bg-dark-600 text-accent-green">
                <i class="fas fa-book-open w-5 text-center"></i>
                <span class="nav-text">Study</span>
              </button>
            </li>
            <li>
              <button data-page="community" class="nav-btn w-full flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-dark-600 transition-colors text-gray-300 hover:text-white">
                <i class="fas fa-users w-5 text-center"></i>
                <span class="nav-text">Community</span>
              </button>
            </li>
          </ul>
        </nav>

        {/* Sidebar Footer */}
        <div id="sidebar-footer" class="p-4 border-t border-dark-600">
          <div class="text-xs text-gray-500 text-center">
            <span class="nav-text">Made for education focused AI hackathons</span>
          </div>
        </div>
      </aside>

      {/* Collapsed Sidebar Toggle (shown when collapsed) */}
      <button id="expand-btn" class="fixed left-0 top-4 z-50 p-3 bg-dark-800 border border-dark-600 rounded-r-lg hover:bg-dark-700 transition-colors hidden">
        <i class="fas fa-chevron-right text-gray-400 hover:text-white"></i>
      </button>

      {/* Main Content Area */}
      <main id="main-content" class="flex-1 ml-64 transition-all duration-300 ease-in-out">
        {/* HOME PAGE */}
        <div id="page-home" class="page hidden">
          <div class="min-h-screen flex flex-col">
            {/* Hero Section */}
            <div class="flex-1 flex items-center justify-center px-8 py-16">
              <div class="max-w-4xl text-center">
                <div class="mb-8">
                  <div class="inline-flex items-center gap-2 px-4 py-2 bg-accent-green/10 border border-accent-green/30 rounded-full text-accent-green text-sm mb-6">
                    <i class="fas fa-sparkles"></i>
                    <span>AI-Powered Learning Platform</span>
                  </div>
                  <h1 class="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
                    Transform Your <span class="text-accent-green">Study Experience</span>
                  </h1>
                  <p class="text-xl text-gray-400 mb-8 max-w-2xl mx-auto">
                    Generate summaries, quizzes, exercises, and more from your course materials using advanced AI engines. 
                    Study smarter, not harder.
                  </p>
                </div>

                <div class="flex flex-wrap justify-center gap-4 mb-12">
                  <button onclick="navigateTo('study')" class="px-8 py-4 bg-accent-green hover:bg-accent-greenHover text-white font-semibold rounded-lg transition-all hover:scale-105 flex items-center gap-2">
                    <i class="fas fa-rocket"></i>
                    Get Started
                  </button>
                  <button class="px-8 py-4 bg-dark-600 hover:bg-dark-500 text-white font-semibold rounded-lg transition-all border border-dark-400 flex items-center gap-2">
                    <i class="fas fa-play-circle"></i>
                    Watch Demo
                  </button>
                </div>

                {/* Features Grid */}
                <div class="grid md:grid-cols-3 gap-6 mt-16">
                  <div class="p-6 bg-dark-800 rounded-xl border border-dark-600 hover:border-accent-green/50 transition-colors">
                    <div class="w-12 h-12 bg-accent-green/10 rounded-lg flex items-center justify-center mb-4 mx-auto">
                      <i class="fas fa-brain text-accent-green text-xl"></i>
                    </div>
                    <h3 class="text-lg font-semibold text-white mb-2">Smart Summaries</h3>
                    <p class="text-gray-400 text-sm">AI-powered summaries that capture key concepts from your materials.</p>
                  </div>
                  <div class="p-6 bg-dark-800 rounded-xl border border-dark-600 hover:border-accent-blue/50 transition-colors">
                    <div class="w-12 h-12 bg-accent-blue/10 rounded-lg flex items-center justify-center mb-4 mx-auto">
                      <i class="fas fa-clipboard-question text-accent-blue text-xl"></i>
                    </div>
                    <h3 class="text-lg font-semibold text-white mb-2">Auto Quizzes</h3>
                    <p class="text-gray-400 text-sm">Generate quizzes and exercises to test your understanding.</p>
                  </div>
                  <div class="p-6 bg-dark-800 rounded-xl border border-dark-600 hover:border-accent-purple/50 transition-colors">
                    <div class="w-12 h-12 bg-accent-purple/10 rounded-lg flex items-center justify-center mb-4 mx-auto">
                      <i class="fas fa-video text-accent-purple text-xl"></i>
                    </div>
                    <h3 class="text-lg font-semibold text-white mb-2">Video Resources</h3>
                    <p class="text-gray-400 text-sm">Find relevant videos and tutorials for deeper learning.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* STUDY PAGE */}
        <div id="page-study" class="page">
          <div class="p-8">
            {/* Page Header */}
            <div class="mb-8">
              <h1 class="text-2xl font-bold text-white mb-2">Study Assistant</h1>
              <p class="text-gray-400">Configure your study session and generate learning materials</p>
            </div>

            <div class="grid lg:grid-cols-3 gap-8">
              {/* Left Column - Configuration */}
              <div class="lg:col-span-2 space-y-6">
                {/* Section 1: Course Information */}
                <section class="bg-dark-800 rounded-xl border border-dark-600 p-6">
                  <h2 class="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                    <span class="w-6 h-6 bg-accent-green rounded-full flex items-center justify-center text-xs font-bold">1</span>
                    Course Information
                  </h2>
                  <div class="grid md:grid-cols-3 gap-4">
                    <div>
                      <label class="block text-sm text-gray-400 mb-2">Speciality</label>
                      <select id="speciality" class="w-full bg-dark-700 border border-dark-500 rounded-lg px-4 py-3 text-white focus:border-accent-green focus:outline-none transition-colors">
                        <option value="">Select Speciality</option>
                        <option value="science">Science</option>
                        <option value="engineering">Engineering</option>
                        <option value="medicine">Medicine</option>
                        <option value="law">Law</option>
                        <option value="business">Business</option>
                        <option value="arts">Arts & Humanities</option>
                      </select>
                    </div>
                    <div>
                      <label class="block text-sm text-gray-400 mb-2">Subject</label>
                      <input type="text" id="subject" placeholder="e.g., Mathematiques" class="w-full bg-dark-700 border border-dark-500 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:border-accent-green focus:outline-none transition-colors" />
                    </div>
                    <div>
                      <label class="block text-sm text-gray-400 mb-2">Chapter</label>
                      <input type="text" id="chapter" placeholder="e.g., Derivees et limites" class="w-full bg-dark-700 border border-dark-500 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:border-accent-green focus:outline-none transition-colors" />
                    </div>
                  </div>
                </section>

                {/* Section 2: File Upload */}
                <section class="bg-dark-800 rounded-xl border border-dark-600 p-6">
                  <h2 class="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                    <span class="w-6 h-6 bg-accent-green rounded-full flex items-center justify-center text-xs font-bold">2</span>
                    Upload Course File
                    <span class="text-xs text-gray-500 font-normal ml-2">(Optional)</span>
                  </h2>
                  <p class="text-sm text-gray-400 mb-4">Upload a PDF, DOCX or TXT file. If provided, the system will use it instead of web search.</p>
                  
                  <div id="dropzone" class="border-2 border-dashed border-dark-500 rounded-xl p-8 text-center hover:border-accent-green/50 transition-colors cursor-pointer relative">
                    <input type="file" id="file-input" accept=".pdf,.docx,.doc,.txt" class="absolute inset-0 w-full h-full opacity-0 cursor-pointer" />
                    <div class="pointer-events-none">
                      <div class="w-16 h-16 bg-dark-600 rounded-full flex items-center justify-center mx-auto mb-4">
                        <i class="fas fa-cloud-upload-alt text-2xl text-gray-400"></i>
                      </div>
                      <p class="text-white font-medium mb-1">Drag and drop file here</p>
                      <p class="text-gray-500 text-sm mb-4">Limit 200MB per file - PDF, DOCX, TXT</p>
                      <button type="button" onclick="document.getElementById('file-input').click()" class="px-4 py-2 bg-dark-600 hover:bg-dark-500 text-white rounded-lg transition-colors text-sm pointer-events-auto">
                        Browse files
                      </button>
                    </div>
                  </div>
                  
                  {/* File Preview */}
                  <div id="file-preview" class="hidden mt-4 p-4 bg-dark-700 rounded-lg flex items-center justify-between">
                    <div class="flex items-center gap-3">
                      <i class="fas fa-file-alt text-accent-green text-xl"></i>
                      <div>
                        <p id="file-name" class="text-white font-medium">filename.pdf</p>
                        <p id="file-size" class="text-gray-500 text-sm">2.4 MB</p>
                      </div>
                    </div>
                    <button id="remove-file" class="p-2 hover:bg-dark-600 rounded-lg transition-colors">
                      <i class="fas fa-times text-gray-400 hover:text-red-400"></i>
                    </button>
                  </div>
                </section>

                {/* Section 3: AI Engine & Tools */}
                <section class="bg-dark-800 rounded-xl border border-dark-600 p-6">
                  <h2 class="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                    <span class="w-6 h-6 bg-accent-green rounded-full flex items-center justify-center text-xs font-bold">3</span>
                    AI Engine & Tools
                  </h2>
                  
                  <div class="grid md:grid-cols-2 gap-6">
                    {/* AI Engine Selection */}
                    <div>
                      <label class="block text-sm text-gray-400 mb-3">AI Engine</label>
                      <div class="space-y-2">
                        <label class="flex items-center gap-3 p-3 bg-dark-700 rounded-lg cursor-pointer hover:bg-dark-600 transition-colors border border-transparent has-[:checked]:border-accent-green">
                          <input type="radio" name="ai-engine" value="deepseek" class="w-4 h-4 accent-accent-green" checked />
                          <div class="flex-1">
                            <span class="text-white font-medium">Deepseek 3.1</span>
                            <span class="ml-2 text-xs px-2 py-0.5 bg-accent-green/20 text-accent-green rounded">Ready</span>
                          </div>
                        </label>
                        <label class="flex items-center gap-3 p-3 bg-dark-700 rounded-lg cursor-pointer hover:bg-dark-600 transition-colors border border-transparent has-[:checked]:border-accent-green">
                          <input type="radio" name="ai-engine" value="gpt5" class="w-4 h-4 accent-accent-green" />
                          <div class="flex-1">
                            <span class="text-white font-medium">Chat GPT 5.1 (OpenAI)</span>
                            <span class="ml-2 text-xs px-2 py-0.5 bg-gray-600 text-gray-400 rounded">Requires Key</span>
                          </div>
                        </label>
                        <label class="flex items-center gap-3 p-3 bg-dark-700 rounded-lg cursor-pointer hover:bg-dark-600 transition-colors border border-transparent has-[:checked]:border-accent-green">
                          <input type="radio" name="ai-engine" value="gemini" class="w-4 h-4 accent-accent-green" />
                          <div class="flex-1">
                            <span class="text-white font-medium">Gemini 3.1</span>
                            <span class="ml-2 text-xs px-2 py-0.5 bg-gray-600 text-gray-400 rounded">Requires Key</span>
                          </div>
                        </label>
                        <label class="flex items-center gap-3 p-3 bg-dark-700 rounded-lg cursor-pointer hover:bg-dark-600 transition-colors border border-transparent has-[:checked]:border-accent-green">
                          <input type="radio" name="ai-engine" value="grok" class="w-4 h-4 accent-accent-green" />
                          <div class="flex-1">
                            <span class="text-white font-medium">Grok 4.1</span>
                            <span class="ml-2 text-xs px-2 py-0.5 bg-gray-600 text-gray-400 rounded">Requires Key</span>
                          </div>
                        </label>
                      </div>
                    </div>

                    {/* Tools Selection */}
                    <div>
                      <label class="block text-sm text-gray-400 mb-3">Tools <span class="text-gray-600">(select one or more)</span></label>
                      <div class="space-y-2">
                        <label class="flex items-center gap-3 p-3 bg-dark-700 rounded-lg cursor-pointer hover:bg-dark-600 transition-colors">
                          <input type="checkbox" name="tools" value="summarize" class="w-4 h-4 accent-accent-green rounded" checked />
                          <span class="text-white">Summarize</span>
                          <span class="ml-auto text-xs text-accent-green"><i class="fas fa-align-left"></i></span>
                        </label>
                        <label class="flex items-center gap-3 p-3 bg-dark-700 rounded-lg cursor-pointer hover:bg-dark-600 transition-colors">
                          <input type="checkbox" name="tools" value="quizzes" class="w-4 h-4 accent-accent-green rounded" checked />
                          <span class="text-white">Quizzes & Exercises</span>
                          <span class="ml-auto text-xs text-accent-blue"><i class="fas fa-clipboard-question"></i></span>
                        </label>
                        <label class="flex items-center gap-3 p-3 bg-dark-700 rounded-lg cursor-pointer hover:bg-dark-600 transition-colors">
                          <input type="checkbox" name="tools" value="projects" class="w-4 h-4 accent-accent-green rounded" checked />
                          <span class="text-white">Related Projects</span>
                          <span class="ml-auto text-xs text-accent-purple"><i class="fas fa-project-diagram"></i></span>
                        </label>
                        <label class="flex items-center gap-3 p-3 bg-dark-700 rounded-lg cursor-pointer hover:bg-dark-600 transition-colors">
                          <input type="checkbox" name="tools" value="videos" class="w-4 h-4 accent-accent-green rounded" checked />
                          <span class="text-white">Videos</span>
                          <span class="ml-auto text-xs text-accent-red"><i class="fas fa-video"></i></span>
                        </label>
                        <label class="flex items-center gap-3 p-3 bg-dark-700 rounded-lg cursor-pointer hover:bg-dark-600 transition-colors">
                          <input type="checkbox" name="tools" value="exams" class="w-4 h-4 accent-accent-green rounded" checked />
                          <span class="text-white">Exams</span>
                          <span class="ml-auto text-xs text-accent-orange"><i class="fas fa-file-alt"></i></span>
                        </label>
                      </div>
                    </div>
                  </div>

                  {/* Guide Mode */}
                  <div class="mt-6 pt-6 border-t border-dark-600">
                    <label class="flex items-center gap-3 cursor-pointer">
                      <input type="checkbox" id="guide-mode" class="w-4 h-4 accent-accent-green rounded" />
                      <span class="text-white">Activate guide mode</span>
                      <span class="text-gray-500 text-sm">(add mini study plan to the summary)</span>
                    </label>
                  </div>
                </section>

                {/* Action Buttons */}
                <section class="flex flex-wrap gap-4">
                  <button id="start-processing-btn" class="flex-1 min-w-[200px] px-6 py-4 bg-accent-green hover:bg-accent-greenHover text-white font-semibold rounded-lg transition-all flex items-center justify-center gap-2">
                    <i class="fas fa-play"></i>
                    Start Processing
                  </button>
                  <button id="new-task-btn" class="px-6 py-4 bg-dark-600 hover:bg-dark-500 text-white font-semibold rounded-lg transition-all border border-dark-400 flex items-center justify-center gap-2">
                    <i class="fas fa-plus"></i>
                    New Task
                  </button>
                  <button id="install-btn" class="px-6 py-4 bg-dark-600 hover:bg-dark-500 text-white font-semibold rounded-lg transition-all border border-dark-400 flex items-center justify-center gap-2" disabled>
                    <i class="fas fa-download"></i>
                    Install
                  </button>
                  <button id="share-btn" class="px-6 py-4 bg-dark-600 hover:bg-dark-500 text-white font-semibold rounded-lg transition-all border border-dark-400 flex items-center justify-center gap-2 relative" disabled>
                    <i class="fas fa-share-alt"></i>
                    Share
                  </button>
                </section>
              </div>

              {/* Right Column - Quick Status */}
              <div class="space-y-6">
                {/* Configuration Status */}
                <div class="bg-dark-800 rounded-xl border border-dark-600 p-6">
                  <h3 class="text-lg font-semibold text-white mb-4">Configuration</h3>
                  <div class="space-y-3">
                    <div class="flex items-center justify-between">
                      <span class="text-gray-400">AI Engine</span>
                      <span id="status-engine" class="text-accent-green">Deepseek 3.1</span>
                    </div>
                    <div class="flex items-center justify-between">
                      <span class="text-gray-400">Tools Selected</span>
                      <span id="status-tools" class="text-white">5</span>
                    </div>
                    <div class="flex items-center justify-between">
                      <span class="text-gray-400">File</span>
                      <span id="status-file" class="text-gray-500">Not uploaded</span>
                    </div>
                  </div>
                </div>

                {/* API Keys Status */}
                <div class="bg-dark-800 rounded-xl border border-dark-600 p-6">
                  <h3 class="text-lg font-semibold text-white mb-4">API Keys Status</h3>
                  <div class="space-y-3">
                    <div class="flex items-center gap-2">
                      <i class="fas fa-check-circle text-accent-green"></i>
                      <span class="text-white">Deepseek 3.1</span>
                      <span class="text-xs text-accent-green ml-auto">Connected</span>
                    </div>
                    <div class="flex items-center gap-2">
                      <i class="fas fa-times-circle text-gray-500"></i>
                      <span class="text-gray-400">GPT 5.1</span>
                      <span class="text-xs text-gray-500 ml-auto">Not configured</span>
                    </div>
                    <div class="flex items-center gap-2">
                      <i class="fas fa-times-circle text-gray-500"></i>
                      <span class="text-gray-400">Gemini 3.1</span>
                      <span class="text-xs text-gray-500 ml-auto">Not configured</span>
                    </div>
                    <div class="flex items-center gap-2">
                      <i class="fas fa-times-circle text-gray-500"></i>
                      <span class="text-gray-400">Grok 4.1</span>
                      <span class="text-xs text-gray-500 ml-auto">Not configured</span>
                    </div>
                  </div>
                </div>

                {/* Recent Tasks */}
                <div class="bg-dark-800 rounded-xl border border-dark-600 p-6">
                  <h3 class="text-lg font-semibold text-white mb-4">Recent Tasks</h3>
                  <div id="recent-tasks" class="space-y-3 text-center text-gray-500 py-4">
                    <i class="fas fa-history text-2xl mb-2"></i>
                    <p class="text-sm">No recent tasks</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* COMMUNITY PAGE */}
        <div id="page-community" class="page hidden">
          <div class="p-8">
            <div class="max-w-4xl mx-auto text-center py-16">
              <div class="w-24 h-24 bg-accent-purple/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <i class="fas fa-users text-4xl text-accent-purple"></i>
              </div>
              <h1 class="text-3xl font-bold text-white mb-4">Community Hub</h1>
              <p class="text-gray-400 mb-8 max-w-xl mx-auto">
                Connect with other learners, share study materials, and collaborate on projects. 
                The community feature is coming soon!
              </p>
              <div class="flex justify-center gap-4">
                <button class="px-6 py-3 bg-accent-purple hover:bg-accent-purple/80 text-white font-semibold rounded-lg transition-all flex items-center gap-2">
                  <i class="fas fa-bell"></i>
                  Notify Me
                </button>
                <button onclick="navigateTo('study')" class="px-6 py-3 bg-dark-600 hover:bg-dark-500 text-white font-semibold rounded-lg transition-all border border-dark-400">
                  Back to Study
                </button>
              </div>
              
              {/* Feature Preview */}
              <div class="grid md:grid-cols-3 gap-6 mt-16 text-left">
                <div class="p-6 bg-dark-800 rounded-xl border border-dark-600">
                  <i class="fas fa-share-nodes text-accent-green text-2xl mb-4"></i>
                  <h3 class="text-lg font-semibold text-white mb-2">Share Materials</h3>
                  <p class="text-gray-400 text-sm">Share your generated study packs with the community.</p>
                </div>
                <div class="p-6 bg-dark-800 rounded-xl border border-dark-600">
                  <i class="fas fa-comments text-accent-blue text-2xl mb-4"></i>
                  <h3 class="text-lg font-semibold text-white mb-2">Discussion Forums</h3>
                  <p class="text-gray-400 text-sm">Ask questions and help others with their studies.</p>
                </div>
                <div class="p-6 bg-dark-800 rounded-xl border border-dark-600">
                  <i class="fas fa-trophy text-accent-orange text-2xl mb-4"></i>
                  <h3 class="text-lg font-semibold text-white mb-2">Leaderboards</h3>
                  <p class="text-gray-400 text-sm">Compete with others and track your progress.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Results Sidebar (Right Panel) */}
      <div id="results-panel" class="fixed right-0 top-0 h-full bg-dark-800 border-l border-dark-600 transform translate-x-full transition-transform duration-300 ease-in-out z-50" style="width: 60%;">
        {/* Resize Handle */}
        <div id="resize-handle" class="absolute left-0 top-0 h-full w-1 cursor-ew-resize hover:bg-accent-green transition-colors"></div>
        
        {/* Panel Header */}
        <div class="flex items-center justify-between p-4 border-b border-dark-600">
          <div class="flex items-center gap-3">
            <div class="w-8 h-8 bg-accent-green/10 rounded-lg flex items-center justify-center">
              <i class="fas fa-file-alt text-accent-green"></i>
            </div>
            <div>
              <h2 class="font-semibold text-white">Study Pack Results</h2>
              <p id="results-subtitle" class="text-xs text-gray-500">Processing...</p>
            </div>
          </div>
          <div class="flex items-center gap-2">
            <button id="minimize-results" class="p-2 hover:bg-dark-600 rounded-lg transition-colors" title="Minimize">
              <i class="fas fa-minus text-gray-400"></i>
            </button>
            <button id="close-results" class="p-2 hover:bg-dark-600 rounded-lg transition-colors" title="Close">
              <i class="fas fa-times text-gray-400"></i>
            </button>
          </div>
        </div>

        {/* Results Tabs */}
        <div class="border-b border-dark-600">
          <div class="flex overflow-x-auto">
            <button class="result-tab px-4 py-3 text-sm font-medium border-b-2 border-accent-green text-accent-green whitespace-nowrap" data-tab="summary">Summary</button>
            <button class="result-tab px-4 py-3 text-sm font-medium border-b-2 border-transparent text-gray-400 hover:text-white whitespace-nowrap" data-tab="videos">Videos</button>
            <button class="result-tab px-4 py-3 text-sm font-medium border-b-2 border-transparent text-gray-400 hover:text-white whitespace-nowrap" data-tab="projects">Projects</button>
            <button class="result-tab px-4 py-3 text-sm font-medium border-b-2 border-transparent text-gray-400 hover:text-white whitespace-nowrap" data-tab="quizzes">Quizzes & Exercises</button>
            <button class="result-tab px-4 py-3 text-sm font-medium border-b-2 border-transparent text-gray-400 hover:text-white whitespace-nowrap" data-tab="exams">Exams</button>
            <button class="result-tab px-4 py-3 text-sm font-medium border-b-2 border-transparent text-gray-400 hover:text-white whitespace-nowrap" data-tab="roadmap">Roadmap</button>
            <button class="result-tab px-4 py-3 text-sm font-medium border-b-2 border-transparent text-gray-400 hover:text-white whitespace-nowrap" data-tab="debug">Debug</button>
          </div>
        </div>

        {/* Results Content */}
        <div id="results-content" class="flex-1 overflow-y-auto p-6" style="height: calc(100% - 120px);">
          {/* Loading State */}
          <div id="results-loading" class="flex flex-col items-center justify-center h-full">
            <div class="w-16 h-16 border-4 border-dark-600 border-t-accent-green rounded-full animate-spin mb-4"></div>
            <p class="text-white font-medium">Generating your study pack...</p>
            <p class="text-gray-500 text-sm mt-2">This may take a few moments</p>
          </div>

          {/* Summary Tab Content */}
          <div id="tab-summary" class="tab-content hidden">
            <div class="prose prose-invert max-w-none">
              <h3 class="text-xl font-bold text-white mb-4">Chapter Summary</h3>
              <div id="summary-content" class="text-gray-300 leading-relaxed space-y-4">
                {/* Content will be populated dynamically */}
              </div>
            </div>
          </div>

          {/* Videos Tab Content */}
          <div id="tab-videos" class="tab-content hidden">
            <h3 class="text-xl font-bold text-white mb-4">Related Videos</h3>
            <div id="videos-content" class="grid gap-4">
              {/* Video cards will be populated dynamically */}
            </div>
          </div>

          {/* Projects Tab Content */}
          <div id="tab-projects" class="tab-content hidden">
            <h3 class="text-xl font-bold text-white mb-4">Related Projects</h3>
            <div id="projects-content" class="space-y-4">
              {/* Projects will be populated dynamically */}
            </div>
          </div>

          {/* Quizzes Tab Content */}
          <div id="tab-quizzes" class="tab-content hidden">
            <h3 class="text-xl font-bold text-white mb-4">Quizzes & Exercises</h3>
            <div id="quizzes-content" class="space-y-4">
              {/* Quizzes will be populated dynamically */}
            </div>
          </div>

          {/* Exams Tab Content */}
          <div id="tab-exams" class="tab-content hidden">
            <h3 class="text-xl font-bold text-white mb-4">Practice Exams</h3>
            <div id="exams-content" class="space-y-4">
              {/* Exams will be populated dynamically */}
            </div>
          </div>

          {/* Roadmap Tab Content */}
          <div id="tab-roadmap" class="tab-content hidden">
            <h3 class="text-xl font-bold text-white mb-4">Study Roadmap</h3>
            <div id="roadmap-content" class="space-y-4">
              {/* Roadmap will be populated dynamically */}
            </div>
          </div>

          {/* Debug Tab Content */}
          <div id="tab-debug" class="tab-content hidden">
            <h3 class="text-xl font-bold text-white mb-4">Debug Information (raw agent outputs)</h3>
            <div id="debug-content" class="bg-dark-900 rounded-lg p-4 font-mono text-sm text-gray-400 overflow-x-auto">
              {/* Debug info will be populated dynamically */}
            </div>
          </div>
        </div>
      </div>

      {/* Share Modal */}
      <div id="share-modal" class="fixed inset-0 bg-black/50 backdrop-blur-sm z-[60] hidden flex items-center justify-center">
        <div class="bg-dark-800 rounded-2xl border border-dark-600 p-6 max-w-md w-full mx-4">
          <div class="flex items-center justify-between mb-6">
            <h3 class="text-xl font-bold text-white">Share Study Pack</h3>
            <button id="close-share-modal" class="p-2 hover:bg-dark-600 rounded-lg transition-colors">
              <i class="fas fa-times text-gray-400"></i>
            </button>
          </div>
          
          <p class="text-gray-400 mb-6">Share your generated study pack with friends and classmates.</p>
          
          <div class="grid grid-cols-4 gap-4 mb-6">
            <button class="share-option flex flex-col items-center gap-2 p-4 bg-dark-700 hover:bg-dark-600 rounded-xl transition-colors" data-platform="whatsapp">
              <i class="fab fa-whatsapp text-2xl text-green-500"></i>
              <span class="text-xs text-gray-400">WhatsApp</span>
            </button>
            <button class="share-option flex flex-col items-center gap-2 p-4 bg-dark-700 hover:bg-dark-600 rounded-xl transition-colors" data-platform="messenger">
              <i class="fab fa-facebook-messenger text-2xl text-blue-500"></i>
              <span class="text-xs text-gray-400">Messenger</span>
            </button>
            <button class="share-option flex flex-col items-center gap-2 p-4 bg-dark-700 hover:bg-dark-600 rounded-xl transition-colors" data-platform="telegram">
              <i class="fab fa-telegram text-2xl text-sky-500"></i>
              <span class="text-xs text-gray-400">Telegram</span>
            </button>
            <button class="share-option flex flex-col items-center gap-2 p-4 bg-dark-700 hover:bg-dark-600 rounded-xl transition-colors" data-platform="discord">
              <i class="fab fa-discord text-2xl text-indigo-400"></i>
              <span class="text-xs text-gray-400">Discord</span>
            </button>
          </div>
          
          <div class="grid grid-cols-4 gap-4 mb-6">
            <button class="share-option flex flex-col items-center gap-2 p-4 bg-dark-700 hover:bg-dark-600 rounded-xl transition-colors" data-platform="twitter">
              <i class="fab fa-x-twitter text-2xl text-white"></i>
              <span class="text-xs text-gray-400">X/Twitter</span>
            </button>
            <button class="share-option flex flex-col items-center gap-2 p-4 bg-dark-700 hover:bg-dark-600 rounded-xl transition-colors" data-platform="linkedin">
              <i class="fab fa-linkedin text-2xl text-blue-600"></i>
              <span class="text-xs text-gray-400">LinkedIn</span>
            </button>
            <button class="share-option flex flex-col items-center gap-2 p-4 bg-dark-700 hover:bg-dark-600 rounded-xl transition-colors" data-platform="email">
              <i class="fas fa-envelope text-2xl text-red-400"></i>
              <span class="text-xs text-gray-400">Email</span>
            </button>
            <button class="share-option flex flex-col items-center gap-2 p-4 bg-dark-700 hover:bg-dark-600 rounded-xl transition-colors" data-platform="copy">
              <i class="fas fa-link text-2xl text-gray-400"></i>
              <span class="text-xs text-gray-400">Copy Link</span>
            </button>
          </div>
          
          <div class="flex items-center gap-2 p-3 bg-dark-700 rounded-lg">
            <input type="text" id="share-link" value="https://studyai.app/pack/abc123" class="flex-1 bg-transparent text-gray-300 text-sm outline-none" readonly />
            <button id="copy-link-btn" class="px-3 py-1 bg-accent-green hover:bg-accent-greenHover text-white text-sm rounded transition-colors">
              Copy
            </button>
          </div>
        </div>
      </div>

      {/* Toast Notification */}
      <div id="toast" class="fixed bottom-4 right-4 px-6 py-3 bg-dark-700 border border-dark-500 rounded-lg shadow-lg transform translate-y-20 opacity-0 transition-all duration-300 z-[70]">
        <div class="flex items-center gap-3">
          <i id="toast-icon" class="fas fa-check-circle text-accent-green"></i>
          <span id="toast-message" class="text-white">Success!</span>
        </div>
      </div>

      {/* JavaScript */}
      <script dangerouslySetInnerHTML={{__html: `
        // State management
        const state = {
          currentPage: 'study',
          sidebarCollapsed: false,
          resultsPanelOpen: false,
          selectedFile: null,
          processingComplete: false,
          results: null
        };

        // DOM Elements
        const sidebar = document.getElementById('sidebar');
        const collapseBtn = document.getElementById('collapse-btn');
        const expandBtn = document.getElementById('expand-btn');
        const mainContent = document.getElementById('main-content');
        const resultsPanel = document.getElementById('results-panel');
        const resizeHandle = document.getElementById('resize-handle');

        // Navigation
        function navigateTo(page) {
          state.currentPage = page;
          
          // Update nav buttons
          document.querySelectorAll('.nav-btn').forEach(btn => {
            btn.classList.remove('bg-dark-600', 'text-accent-green');
            btn.classList.add('text-gray-300', 'hover:text-white');
          });
          const activeBtn = document.querySelector(\`[data-page="\${page}"]\`);
          if (activeBtn) {
            activeBtn.classList.add('bg-dark-600', 'text-accent-green');
            activeBtn.classList.remove('text-gray-300', 'hover:text-white');
          }

          // Show/hide pages
          document.querySelectorAll('.page').forEach(p => p.classList.add('hidden'));
          const targetPage = document.getElementById(\`page-\${page}\`);
          if (targetPage) {
            targetPage.classList.remove('hidden');
          }
        }

        // Sidebar toggle
        function toggleSidebar() {
          state.sidebarCollapsed = !state.sidebarCollapsed;
          
          if (state.sidebarCollapsed) {
            sidebar.style.width = '64px';
            mainContent.style.marginLeft = '64px';
            document.querySelectorAll('.nav-text').forEach(el => el.classList.add('hidden'));
            document.getElementById('sidebar-logo').classList.add('hidden');
            document.getElementById('sidebar-footer').classList.add('hidden');
            collapseBtn.querySelector('i').classList.remove('fa-chevron-left');
            collapseBtn.querySelector('i').classList.add('fa-chevron-right');
          } else {
            sidebar.style.width = '256px';
            mainContent.style.marginLeft = '256px';
            document.querySelectorAll('.nav-text').forEach(el => el.classList.remove('hidden'));
            document.getElementById('sidebar-logo').classList.remove('hidden');
            document.getElementById('sidebar-footer').classList.remove('hidden');
            collapseBtn.querySelector('i').classList.add('fa-chevron-left');
            collapseBtn.querySelector('i').classList.remove('fa-chevron-right');
          }
        }

        // Results panel
        function openResultsPanel() {
          state.resultsPanelOpen = true;
          resultsPanel.classList.remove('translate-x-full');
          
          // Adjust main content
          if (!state.sidebarCollapsed) {
            mainContent.style.marginRight = '60%';
          }
        }

        function closeResultsPanel() {
          state.resultsPanelOpen = false;
          resultsPanel.classList.add('translate-x-full');
          mainContent.style.marginRight = '0';
        }

        // Results panel resize
        let isResizing = false;
        resizeHandle.addEventListener('mousedown', (e) => {
          isResizing = true;
          document.body.style.cursor = 'ew-resize';
          document.body.style.userSelect = 'none';
        });

        document.addEventListener('mousemove', (e) => {
          if (!isResizing) return;
          
          const width = window.innerWidth - e.clientX;
          const minWidth = 300;
          const maxWidth = window.innerWidth * 0.9;
          
          if (width >= minWidth && width <= maxWidth) {
            resultsPanel.style.width = width + 'px';
            if (!state.sidebarCollapsed) {
              mainContent.style.marginRight = width + 'px';
            }
          }
        });

        document.addEventListener('mouseup', () => {
          isResizing = false;
          document.body.style.cursor = '';
          document.body.style.userSelect = '';
        });

        // File upload handling
        const dropzone = document.getElementById('dropzone');
        const fileInput = document.getElementById('file-input');
        const filePreview = document.getElementById('file-preview');

        function handleFile(file) {
          if (file) {
            state.selectedFile = file;
            document.getElementById('file-name').textContent = file.name;
            document.getElementById('file-size').textContent = formatFileSize(file.size);
            filePreview.classList.remove('hidden');
            dropzone.classList.add('hidden');
            document.getElementById('status-file').textContent = file.name;
            document.getElementById('status-file').classList.remove('text-gray-500');
            document.getElementById('status-file').classList.add('text-accent-green');
          }
        }

        function removeFile() {
          state.selectedFile = null;
          fileInput.value = '';
          filePreview.classList.add('hidden');
          dropzone.classList.remove('hidden');
          document.getElementById('status-file').textContent = 'Not uploaded';
          document.getElementById('status-file').classList.add('text-gray-500');
          document.getElementById('status-file').classList.remove('text-accent-green');
        }

        function formatFileSize(bytes) {
          if (bytes === 0) return '0 Bytes';
          const k = 1024;
          const sizes = ['Bytes', 'KB', 'MB', 'GB'];
          const i = Math.floor(Math.log(bytes) / Math.log(k));
          return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
        }

        fileInput.addEventListener('change', (e) => handleFile(e.target.files[0]));

        dropzone.addEventListener('dragover', (e) => {
          e.preventDefault();
          dropzone.classList.add('border-accent-green', 'bg-accent-green/5');
        });

        dropzone.addEventListener('dragleave', (e) => {
          e.preventDefault();
          dropzone.classList.remove('border-accent-green', 'bg-accent-green/5');
        });

        dropzone.addEventListener('drop', (e) => {
          e.preventDefault();
          dropzone.classList.remove('border-accent-green', 'bg-accent-green/5');
          handleFile(e.dataTransfer.files[0]);
        });

        document.getElementById('remove-file').addEventListener('click', removeFile);

        // Tab switching in results panel
        document.querySelectorAll('.result-tab').forEach(tab => {
          tab.addEventListener('click', () => {
            const tabName = tab.dataset.tab;
            
            // Update tab styles
            document.querySelectorAll('.result-tab').forEach(t => {
              t.classList.remove('border-accent-green', 'text-accent-green');
              t.classList.add('border-transparent', 'text-gray-400');
            });
            tab.classList.add('border-accent-green', 'text-accent-green');
            tab.classList.remove('border-transparent', 'text-gray-400');
            
            // Show/hide content
            document.querySelectorAll('.tab-content').forEach(c => c.classList.add('hidden'));
            const content = document.getElementById(\`tab-\${tabName}\`);
            if (content) content.classList.remove('hidden');
            document.getElementById('results-loading').classList.add('hidden');
          });
        });

        // Start Processing
        document.getElementById('start-processing-btn').addEventListener('click', () => {
          const subject = document.getElementById('subject').value || 'Mathematiques';
          const chapter = document.getElementById('chapter').value || 'Derivees et limites';
          
          openResultsPanel();
          document.getElementById('results-subtitle').textContent = \`\${subject} - \${chapter}\`;
          document.getElementById('results-loading').classList.remove('hidden');
          document.querySelectorAll('.tab-content').forEach(c => c.classList.add('hidden'));
          
          // Simulate processing
          setTimeout(() => {
            state.processingComplete = true;
            document.getElementById('install-btn').disabled = false;
            document.getElementById('share-btn').disabled = false;
            
            populateSampleResults(subject, chapter);
            
            // Show summary tab
            document.getElementById('results-loading').classList.add('hidden');
            document.getElementById('tab-summary').classList.remove('hidden');
            document.getElementById('results-subtitle').textContent = \`\${subject} - \${chapter} (Complete)\`;
            
            showToast('Study pack generated successfully!', 'success');
          }, 2000);
        });

        // New Task
        document.getElementById('new-task-btn').addEventListener('click', () => {
          // Reset form
          document.getElementById('speciality').value = '';
          document.getElementById('subject').value = '';
          document.getElementById('chapter').value = '';
          removeFile();
          
          // Reset results
          state.processingComplete = false;
          document.getElementById('install-btn').disabled = true;
          document.getElementById('share-btn').disabled = true;
          
          if (state.resultsPanelOpen) {
            document.getElementById('results-loading').classList.remove('hidden');
            document.querySelectorAll('.tab-content').forEach(c => c.classList.add('hidden'));
            document.getElementById('results-subtitle').textContent = 'Ready for new task';
          }
          
          showToast('New task started', 'info');
        });

        // Install Button
        document.getElementById('install-btn').addEventListener('click', () => {
          if (state.processingComplete) {
            generateHTMLDownload();
          }
        });

        // Share functionality
        document.getElementById('share-btn').addEventListener('click', () => {
          if (state.processingComplete) {
            document.getElementById('share-modal').classList.remove('hidden');
          }
        });

        document.getElementById('close-share-modal').addEventListener('click', () => {
          document.getElementById('share-modal').classList.add('hidden');
        });

        document.querySelectorAll('.share-option').forEach(option => {
          option.addEventListener('click', () => {
            const platform = option.dataset.platform;
            shareToplatform(platform);
          });
        });

        document.getElementById('copy-link-btn').addEventListener('click', () => {
          const link = document.getElementById('share-link').value;
          navigator.clipboard.writeText(link);
          showToast('Link copied to clipboard!', 'success');
        });

        function shareToplatform(platform) {
          const url = encodeURIComponent(document.getElementById('share-link').value);
          const text = encodeURIComponent('Check out my study pack!');
          
          const shareUrls = {
            whatsapp: \`https://wa.me/?text=\${text}%20\${url}\`,
            messenger: \`https://www.facebook.com/sharer/sharer.php?u=\${url}\`,
            telegram: \`https://t.me/share/url?url=\${url}&text=\${text}\`,
            discord: \`https://discord.com/channels/@me\`,
            twitter: \`https://twitter.com/intent/tweet?text=\${text}&url=\${url}\`,
            linkedin: \`https://www.linkedin.com/sharing/share-offsite/?url=\${url}\`,
            email: \`mailto:?subject=Study Pack&body=\${text}%20\${url}\`,
            copy: null
          };
          
          if (platform === 'copy') {
            navigator.clipboard.writeText(decodeURIComponent(url));
            showToast('Link copied!', 'success');
          } else if (shareUrls[platform]) {
            window.open(shareUrls[platform], '_blank');
          }
          
          document.getElementById('share-modal').classList.add('hidden');
        }

        // Toast notification
        function showToast(message, type = 'success') {
          const toast = document.getElementById('toast');
          const icon = document.getElementById('toast-icon');
          const msg = document.getElementById('toast-message');
          
          msg.textContent = message;
          icon.className = type === 'success' 
            ? 'fas fa-check-circle text-accent-green' 
            : type === 'error' 
              ? 'fas fa-times-circle text-red-500'
              : 'fas fa-info-circle text-blue-500';
          
          toast.classList.remove('translate-y-20', 'opacity-0');
          
          setTimeout(() => {
            toast.classList.add('translate-y-20', 'opacity-0');
          }, 3000);
        }

        // Generate HTML download
        function generateHTMLDownload() {
          const subject = document.getElementById('subject').value || 'Mathematiques';
          const chapter = document.getElementById('chapter').value || 'Derivees et limites';
          
          const htmlContent = \`
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Study Pack - \${subject} - \${chapter}</title>
  <script src="https://cdn.tailwindcss.com"><\\/script>
  <style>
    body { background: #0a0a0a; color: #f3f4f6; }
    .section { background: #121212; border: 1px solid #242424; border-radius: 12px; padding: 24px; margin-bottom: 24px; }
  </style>
</head>
<body class="p-8 max-w-4xl mx-auto">
  <h1 class="text-3xl font-bold mb-2">\${subject}</h1>
  <h2 class="text-xl text-gray-400 mb-8">\${chapter}</h2>
  
  <div class="section">
    <h3 class="text-xl font-semibold mb-4 text-green-500">Summary</h3>
    <div id="summary">\${document.getElementById('summary-content')?.innerHTML || 'No summary available'}</div>
  </div>
  
  <div class="section">
    <h3 class="text-xl font-semibold mb-4 text-blue-500">Quizzes & Exercises</h3>
    <div id="quizzes">\${document.getElementById('quizzes-content')?.innerHTML || 'No quizzes available'}</div>
  </div>
  
  <div class="section">
    <h3 class="text-xl font-semibold mb-4 text-purple-500">Related Projects</h3>
    <div id="projects">\${document.getElementById('projects-content')?.innerHTML || 'No projects available'}</div>
  </div>
  
  <div class="section">
    <h3 class="text-xl font-semibold mb-4 text-red-500">Videos</h3>
    <div id="videos">\${document.getElementById('videos-content')?.innerHTML || 'No videos available'}</div>
  </div>
  
  <div class="section">
    <h3 class="text-xl font-semibold mb-4 text-orange-500">Exams</h3>
    <div id="exams">\${document.getElementById('exams-content')?.innerHTML || 'No exams available'}</div>
  </div>
  
  <footer class="text-center text-gray-500 text-sm mt-8">
    Generated by StudyAI - AI-Powered Learning Platform
  </footer>
</body>
</html>\`;
          
          const blob = new Blob([htmlContent], { type: 'text/html' });
          const url = URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = url;
          a.download = \`study-pack-\${subject.toLowerCase().replace(/\\s+/g, '-')}-\${chapter.toLowerCase().replace(/\\s+/g, '-')}.html\`;
          a.click();
          URL.revokeObjectURL(url);
          
          showToast('Study pack downloaded!', 'success');
        }

        // Populate sample results
        function populateSampleResults(subject, chapter) {
          // Summary
          document.getElementById('summary-content').innerHTML = \`
            <p class="mb-4">This chapter covers the fundamental concepts of <strong>\${chapter}</strong> in \${subject}. Key topics include:</p>
            <ul class="list-disc list-inside space-y-2 mb-4">
              <li>Definition and basic principles</li>
              <li>Core theorems and proofs</li>
              <li>Applications in real-world scenarios</li>
              <li>Problem-solving techniques</li>
            </ul>
            <p class="mb-4">Understanding these concepts is essential for progressing to more advanced topics in the field.</p>
            <div class="p-4 bg-accent-green/10 border border-accent-green/30 rounded-lg mt-4">
              <h4 class="font-semibold text-accent-green mb-2">Key Takeaways</h4>
              <ul class="text-sm space-y-1 text-gray-300">
                <li>• Master the fundamental definitions first</li>
                <li>• Practice with varied problem types</li>
                <li>• Connect concepts to practical applications</li>
              </ul>
            </div>
          \`;
          
          // Videos
          document.getElementById('videos-content').innerHTML = \`
            <div class="grid gap-4">
              <div class="p-4 bg-dark-700 rounded-lg flex gap-4">
                <div class="w-32 h-20 bg-dark-600 rounded flex items-center justify-center">
                  <i class="fas fa-play-circle text-2xl text-red-500"></i>
                </div>
                <div class="flex-1">
                  <h4 class="font-medium text-white mb-1">Introduction to \${chapter}</h4>
                  <p class="text-sm text-gray-400 mb-2">A comprehensive overview of the topic</p>
                  <span class="text-xs text-gray-500">15:32 • YouTube</span>
                </div>
              </div>
              <div class="p-4 bg-dark-700 rounded-lg flex gap-4">
                <div class="w-32 h-20 bg-dark-600 rounded flex items-center justify-center">
                  <i class="fas fa-play-circle text-2xl text-red-500"></i>
                </div>
                <div class="flex-1">
                  <h4 class="font-medium text-white mb-1">Solved Problems - \${chapter}</h4>
                  <p class="text-sm text-gray-400 mb-2">Step-by-step problem solving guide</p>
                  <span class="text-xs text-gray-500">23:15 • YouTube</span>
                </div>
              </div>
            </div>
          \`;
          
          // Projects
          document.getElementById('projects-content').innerHTML = \`
            <div class="space-y-4">
              <div class="p-4 bg-dark-700 rounded-lg">
                <div class="flex items-center gap-2 mb-2">
                  <i class="fas fa-project-diagram text-accent-purple"></i>
                  <h4 class="font-medium text-white">Interactive \${chapter} Visualizer</h4>
                </div>
                <p class="text-sm text-gray-400 mb-3">Build an interactive tool to visualize key concepts</p>
                <div class="flex gap-2">
                  <span class="text-xs px-2 py-1 bg-dark-600 rounded text-gray-400">Python</span>
                  <span class="text-xs px-2 py-1 bg-dark-600 rounded text-gray-400">Matplotlib</span>
                </div>
              </div>
              <div class="p-4 bg-dark-700 rounded-lg">
                <div class="flex items-center gap-2 mb-2">
                  <i class="fas fa-project-diagram text-accent-purple"></i>
                  <h4 class="font-medium text-white">\${subject} Calculator App</h4>
                </div>
                <p class="text-sm text-gray-400 mb-3">Create a calculator for solving \${chapter} problems</p>
                <div class="flex gap-2">
                  <span class="text-xs px-2 py-1 bg-dark-600 rounded text-gray-400">JavaScript</span>
                  <span class="text-xs px-2 py-1 bg-dark-600 rounded text-gray-400">React</span>
                </div>
              </div>
            </div>
          \`;
          
          // Quizzes
          document.getElementById('quizzes-content').innerHTML = \`
            <div class="space-y-4">
              <div class="p-4 bg-dark-700 rounded-lg">
                <h4 class="font-medium text-white mb-3">Quiz 1: Basic Concepts</h4>
                <div class="space-y-3">
                  <div class="p-3 bg-dark-600 rounded">
                    <p class="text-sm text-gray-300 mb-2">1. What is the primary definition of \${chapter}?</p>
                    <div class="space-y-1">
                      <label class="flex items-center gap-2 text-sm text-gray-400 cursor-pointer">
                        <input type="radio" name="q1" class="accent-accent-green"> Option A
                      </label>
                      <label class="flex items-center gap-2 text-sm text-gray-400 cursor-pointer">
                        <input type="radio" name="q1" class="accent-accent-green"> Option B
                      </label>
                      <label class="flex items-center gap-2 text-sm text-gray-400 cursor-pointer">
                        <input type="radio" name="q1" class="accent-accent-green"> Option C
                      </label>
                    </div>
                  </div>
                </div>
                <button class="mt-4 px-4 py-2 bg-accent-green hover:bg-accent-greenHover text-white rounded-lg text-sm transition-colors">
                  Check Answers
                </button>
              </div>
            </div>
          \`;
          
          // Exams
          document.getElementById('exams-content').innerHTML = \`
            <div class="space-y-4">
              <div class="p-4 bg-dark-700 rounded-lg">
                <div class="flex items-center justify-between mb-3">
                  <h4 class="font-medium text-white">Practice Exam 1</h4>
                  <span class="text-xs px-2 py-1 bg-accent-orange/20 text-accent-orange rounded">45 min</span>
                </div>
                <p class="text-sm text-gray-400 mb-4">Complete exam covering all topics in \${chapter}</p>
                <div class="flex items-center gap-4 text-sm text-gray-500">
                  <span><i class="fas fa-question-circle mr-1"></i> 20 questions</span>
                  <span><i class="fas fa-star mr-1"></i> Medium difficulty</span>
                </div>
                <button class="mt-4 px-4 py-2 bg-accent-orange hover:bg-accent-orange/80 text-white rounded-lg text-sm transition-colors">
                  Start Exam
                </button>
              </div>
            </div>
          \`;
          
          // Roadmap
          document.getElementById('roadmap-content').innerHTML = \`
            <div class="space-y-4">
              <div class="flex gap-4">
                <div class="flex flex-col items-center">
                  <div class="w-8 h-8 bg-accent-green rounded-full flex items-center justify-center">
                    <i class="fas fa-check text-white text-sm"></i>
                  </div>
                  <div class="w-0.5 h-12 bg-accent-green"></div>
                </div>
                <div class="flex-1 pb-8">
                  <h4 class="font-medium text-white mb-1">Week 1: Fundamentals</h4>
                  <p class="text-sm text-gray-400">Master basic definitions and concepts</p>
                </div>
              </div>
              <div class="flex gap-4">
                <div class="flex flex-col items-center">
                  <div class="w-8 h-8 bg-accent-blue rounded-full flex items-center justify-center">
                    <span class="text-white text-sm font-medium">2</span>
                  </div>
                  <div class="w-0.5 h-12 bg-dark-500"></div>
                </div>
                <div class="flex-1 pb-8">
                  <h4 class="font-medium text-white mb-1">Week 2: Applications</h4>
                  <p class="text-sm text-gray-400">Apply concepts to solve problems</p>
                </div>
              </div>
              <div class="flex gap-4">
                <div class="flex flex-col items-center">
                  <div class="w-8 h-8 bg-dark-500 rounded-full flex items-center justify-center">
                    <span class="text-gray-400 text-sm font-medium">3</span>
                  </div>
                </div>
                <div class="flex-1">
                  <h4 class="font-medium text-white mb-1">Week 3: Advanced Topics</h4>
                  <p class="text-sm text-gray-400">Explore advanced applications</p>
                </div>
              </div>
            </div>
          \`;
          
          // Debug
          document.getElementById('debug-content').innerHTML = \`<pre class="whitespace-pre-wrap">AI_Everything (web search raw)

[1] Chapter: \${chapter}
Subject: \${subject}
Query: "\${chapter} \${subject}"
Timestamp: \${new Date().toISOString()}

Search Results:
- Found 15 relevant documents
- Processing time: 1.2s
- Model: Deepseek 3.1
- Tokens used: 2,456

Raw Response:
{
  "status": "success",
  "summary_generated": true,
  "quizzes_count": 5,
  "videos_found": 8,
  "projects_suggested": 3,
  "exam_generated": true
}</pre>\`;
        }

        // Update status when tools change
        document.querySelectorAll('input[name="tools"]').forEach(checkbox => {
          checkbox.addEventListener('change', () => {
            const count = document.querySelectorAll('input[name="tools"]:checked').length;
            document.getElementById('status-tools').textContent = count;
          });
        });

        // Update status when AI engine changes
        document.querySelectorAll('input[name="ai-engine"]').forEach(radio => {
          radio.addEventListener('change', (e) => {
            const engineNames = {
              deepseek: 'Deepseek 3.1',
              gpt5: 'GPT 5.1',
              gemini: 'Gemini 3.1',
              grok: 'Grok 4.1'
            };
            document.getElementById('status-engine').textContent = engineNames[e.target.value];
          });
        });

        // Event listeners
        collapseBtn.addEventListener('click', toggleSidebar);
        expandBtn.addEventListener('click', toggleSidebar);
        document.getElementById('close-results').addEventListener('click', closeResultsPanel);
        document.getElementById('minimize-results').addEventListener('click', closeResultsPanel);

        document.querySelectorAll('.nav-btn').forEach(btn => {
          btn.addEventListener('click', () => navigateTo(btn.dataset.page));
        });

        // Close share modal on outside click
        document.getElementById('share-modal').addEventListener('click', (e) => {
          if (e.target === document.getElementById('share-modal')) {
            document.getElementById('share-modal').classList.add('hidden');
          }
        });

        // Make navigateTo global
        window.navigateTo = navigateTo;
      `}} />
    </div>
  )
})

// API endpoint for processing (placeholder)
app.post('/api/process', async (c) => {
  const body = await c.req.json()
  return c.json({
    success: true,
    message: 'Processing started',
    data: body
  })
})

export default app
