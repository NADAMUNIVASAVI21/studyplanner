import React, { Component } from 'react';
import './App.css';

class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      showAuthPopup: false, // Changed to false to show initial view first
      authMode: 'signin',
      authUsername: '', // For sign-up
      authEmail: '', // For both sign-in and sign-up
      authPassword: '',
      authConfirmPassword: '', // For sign-up
      authError: '',
      showInitialView: true, // New state to control pp.png and Sign In button
      showMainImages: false,
      showMenu: false,
      showTopMenuBar: false,
      backgroundType: 'image',
      backgroundSource: 'bg.jpg',
      menuItems: [
        { title: 'DSA' },
        { title: 'WEB DEVELOPMENT' },
        { title: 'INTERNSHIPS' }
      ],
      topMenuItems: [
        'Tasks',
        'Resource Hub',
        'Skill Tracker',
        'Mock Interview',
        'AI Bot'
      ],
      activeTopMenuItem: 'Tasks',
      taskItems: [],
      newTaskText: '',
      editingIndex: null,
      editTitle: '',
      menuPositionedAtTop: false,
      resourceLinks: [
        { title: 'Google', url: 'https://www.google.com' },
        { title: 'GitHub', url: 'https://www.github.com' }
      ],
      newResourceTitle: '',
      newResourceUrl: '',
      editingResourceIndex: null,
      editResourceTitle: '',
      editResourceUrl: '',
      aiGoal: '',
      roadmapSteps: [],
      interviewQuestions: {
        Technical: ['Explain a binary search algorithm.', 'What is a REST API?'],
        HR: ['Why should we hire you?', 'What are your strengths?'],
        Behavioral: ['Describe a time you faced a challenge.', 'How do you handle stress?']
      },
      currentQuestion: '',
      userAnswer: '',
      feedback: '',
      skills: [
        { name: 'Python', progress: 70, notes: 'Completed 50 LeetCode problems' },
        { name: 'React', progress: 40, notes: 'Built a portfolio website' }
      ],
      newSkillName: '',
      newSkillProgress: 0,
      newSkillNotes: '',
      editingSkillIndex: null,
      editSkillName: '',
      editSkillProgress: 0,
      editSkillNotes: ''
    };
    this.menuContainerRef = React.createRef();
    this.resourceContainerRef = React.createRef();
  }

  handleAuthModeToggle = () => {
    this.setState(prevState => ({
      authMode: prevState.authMode === 'signin' ? 'signup' : 'signin',
      authUsername: '',
      authEmail: '',
      authPassword: '',
      authConfirmPassword: '',
      authError: ''
    }));
  }

  handleAuthUsernameChange = (e) => {
    this.setState({ authUsername: e.target.value, authError: '' });
  }

  handleAuthEmailChange = (e) => {
    this.setState({ authEmail: e.target.value, authError: '' });
  }

  handleAuthPasswordChange = (e) => {
    this.setState({ authPassword: e.target.value, authError: '' });
  }

  handleAuthConfirmPasswordChange = (e) => {
    this.setState({ authConfirmPassword: e.target.value, authError: '' });
  }

  handleAuthSubmit = () => {
    const { authMode, authUsername, authEmail, authPassword, authConfirmPassword } = this.state;
    
    // Email validation regex
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    if (!authEmail.trim() || !emailRegex.test(authEmail)) {
      this.setState({ authError: 'Please enter a valid email address' });
      return;
    }

    if (authPassword.length < 6) {
      this.setState({ authError: 'Password must be at least 6 characters' });
      return;
    }

    if (authMode === 'signup') {
      if (!authUsername.trim() || authUsername.length < 3) {
        this.setState({ authError: 'Username must be at least 3 characters' });
        return;
      }
      if (authPassword !== authConfirmPassword) {
        this.setState({ authError: 'Passwords do not match' });
        return;
      }
    }

    // Mock successful authentication
    this.setState({
      showAuthPopup: false,
      showInitialView: false, // Hide initial view after auth
      showMainImages: true, // Show main images after auth
      authUsername: '',
      authEmail: '',
      authPassword: '',
      authConfirmPassword: '',
      authError: ''
    });
  }

  handleSignInButtonClick = () => {
    this.setState({ showAuthPopup: true, authMode: 'signin' });
  }

  handleB2Click = () => {
    this.setState({ 
      showMainImages: false,
      showMenu: true,
      backgroundType: 'video',
      backgroundSource: 'bg.mp4'
    });
  }

  handleCImageClick = () => {
    this.setState({ 
      showMainImages: false,
      showInitialView: true // Return to initial view
    });
  }

  handleAddCard = () => {
    const newCard = {
      title: `NEW CARD ${this.state.menuItems.length + 1}`
    };
    this.setState(prevState => {
      const updatedMenuItems = [...prevState.menuItems, newCard];
      setTimeout(() => {
        if (this.menuContainerRef.current) {
          const lastCard = this.menuContainerRef.current.children[updatedMenuItems.length - 1];
          lastCard.scrollIntoView({ behavior: 'smooth', inline: 'end' });
        }
      }, 0);
      return { menuItems: updatedMenuItems };
    });
  }

  handleDeleteCard = (index) => {
    this.setState(prevState => {
      const updatedMenuItems = prevState.menuItems.filter((_, i) => i !== index);
      return { menuItems: updatedMenuItems, editingIndex: null };
    });
  }

  handleEditCard = (index) => {
    const item = this.state.menuItems[index];
    this.setState({
      editingIndex: index,
      editTitle: item.title
    });
  }

  handleSaveEdit = (index) => {
    this.setState(prevState => {
      const updatedMenuItems = [...prevState.menuItems];
      updatedMenuItems[index] = {
        title: prevState.editTitle
      };
      return { menuItems: updatedMenuItems, editingIndex: null, editTitle: '' };
    });
  }

  handleCancelEdit = () => {
    this.setState({ editingIndex: null, editTitle: '' });
  }

  handleTitleChange = (e) => {
    this.setState({ editTitle: e.target.value });
  }

  handleOpenCard = () => {
    this.setState({
      showMenu: false,
      showTopMenuBar: true,
      menuPositionedAtTop: false
    });
  }

  handleTopMenuClick = (menuItem) => {
    this.setState({ activeTopMenuItem: menuItem });
  }

  handleToggleTask = (id) => {
    this.setState(prevState => ({
      taskItems: prevState.taskItems.map(item =>
        item.id === id ? { ...item, completed: !item.completed } : item
      )
    }));
  }

  handleAddTask = () => {
    if (this.state.newTaskText.trim()) {
      const newTask = {
        id: Date.now(),
        text: this.state.newTaskText,
        completed: false
      };
      this.setState(prevState => ({
        taskItems: [...prevState.taskItems, newTask],
        newTaskText: ''
      }));
    }
  }

  handleDeleteTask = (id) => {
    this.setState(prevState => ({
      taskItems: prevState.taskItems.filter(item => item.id !== id)
    }));
  }

  handleTaskTextChange = (e) => {
    this.setState({ newTaskText: e.target.value });
  }

  handleAddResource = () => {
    const { newResourceTitle, newResourceUrl } = this.state;
    if (newResourceTitle.trim() && newResourceUrl.trim()) {
      const newResource = {
        title: newResourceTitle,
        url: newResourceUrl.startsWith('http') ? newResourceUrl : `https://${newResourceUrl}`
      };
      this.setState(prevState => {
        const updatedResourceLinks = [...prevState.resourceLinks, newResource];
        setTimeout(() => {
          if (this.resourceContainerRef.current) {
            const lastCard = this.resourceContainerRef.current.children[updatedResourceLinks.length - 1];
            lastCard.scrollIntoView({ behavior: 'smooth', inline: 'end' });
          }
        }, 0);
        return { 
          resourceLinks: updatedResourceLinks,
          newResourceTitle: '',
          newResourceUrl: ''
        };
      });
    }
  }

  handleDeleteResource = (index) => {
    this.setState(prevState => ({
      resourceLinks: prevState.resourceLinks.filter((_, i) => i !== index),
      editingResourceIndex: null
    }));
  }

  handleEditResource = (index) => {
    const resource = this.state.resourceLinks[index];
    this.setState({
      editingResourceIndex: index,
      editResourceTitle: resource.title,
      editResourceUrl: resource.url
    });
  }

  handleSaveResourceEdit = (index) => {
    this.setState(prevState => {
      const updatedResourceLinks = [...prevState.resourceLinks];
      updatedResourceLinks[index] = {
        title: prevState.editResourceTitle,
        url: prevState.editResourceUrl.startsWith('http') ? prevState.editResourceUrl : `https://${prevState.editResourceUrl}`
      };
      return { 
        resourceLinks: updatedResourceLinks,
        editingResourceIndex: null,
        editResourceTitle: '',
        editResourceUrl: ''
      };
    });
  }

  handleCancelResourceEdit = () => {
    this.setState({ 
      editingResourceIndex: null,
      editResourceTitle: '',
      editResourceUrl: ''
    });
  }

  handleResourceTitleChange = (e) => {
    this.setState({ newResourceTitle: e.target.value });
  }

  handleResourceUrlChange = (e) => {
    this.setState({ newResourceUrl: e.target.value });
  }

  handleEditResourceTitleChange = (e) => {
    this.setState({ editResourceTitle: e.target.value });
  }

  handleEditResourceUrlChange = (e) => {
    this.setState({ editResourceUrl: e.target.value });
  }

  handleAIGoalChange = (e) => {
    this.setState({ aiGoal: e.target.value });
  }

  handleGenerateRoadmap = () => {
    const { aiGoal } = this.state;
    if (!aiGoal.trim()) {
      this.setState({ roadmapSteps: ['Please enter a goal to generate a roadmap.'] });
      return;
    }

    let steps = [];
    const goalLower = aiGoal.toLowerCase();
    if (goalLower.includes('python')) {
      steps = [
        'Learn Python basics (variables, data types, loops)',
        'Understand functions and modules',
        'Explore libraries like NumPy and Pandas',
        'Build a small project (e.g., calculator)',
        'Learn object-oriented programming',
        'Contribute to open-source Python projects'
      ];
    } else if (goalLower.includes('web development')) {
      steps = [
        'Learn HTML and CSS basics',
        'Understand JavaScript fundamentals',
        'Explore a framework like React or Vue',
        'Build a personal portfolio website',
        'Learn about APIs and backend basics',
        'Deploy a web app to a hosting platform'
      ];
    } else if (goalLower.includes('data science')) {
      steps = [
        'Learn Python or R basics',
        'Study statistics and probability',
        'Explore data visualization with Matplotlib/Seaborn',
        'Learn machine learning basics with scikit-learn',
        'Work on a Kaggle dataset',
        'Build a predictive model'
      ];
    } else {
      steps = [
        `Define clear objectives for ${aiGoal}`,
        'Break down the goal into smaller milestones',
        'Research relevant resources and tutorials',
        'Practice consistently with small projects',
        'Seek feedback from communities or mentors',
        'Review and refine your skills'
      ];
    }

    this.setState({ roadmapSteps: steps, aiGoal: '' });
  }

  handleGetQuestion = (category) => {
    const questions = this.state.interviewQuestions[category];
    const randomQuestion = questions[Math.floor(Math.random() * questions.length)];
    this.setState({ currentQuestion: randomQuestion, userAnswer: '', feedback: '' });
  }

  handleSubmitAnswer = () => {
    const { userAnswer } = this.state;
    const feedback = userAnswer.length > 50 ? 'Good response! Try adding specific examples.' : 'Too short. Elaborate with details.';
    this.setState({ feedback });
  }

  handleAddSkill = () => {
    const { newSkillName, newSkillProgress, newSkillNotes } = this.state;
    if (newSkillName.trim()) {
      const newSkill = {
        name: newSkillName,
        progress: newSkillProgress,
        notes: newSkillNotes.trim()
      };
      this.setState(prevState => ({
        skills: [...prevState.skills, newSkill],
        newSkillName: '',
        newSkillProgress: 0,
        newSkillNotes: ''
      }));
    }
  }

  handleDeleteSkill = (index) => {
    this.setState(prevState => ({
      skills: prevState.skills.filter((_, i) => i !== index),
      editingSkillIndex: null
    }));
  }

  handleEditSkill = (index) => {
    const skill = this.state.skills[index];
    this.setState({
      editingSkillIndex: index,
      editSkillName: skill.name,
      editSkillProgress: skill.progress,
      editSkillNotes: skill.notes
    });
  }

  handleSaveSkillEdit = (index) => {
    this.setState(prevState => {
      const updatedSkills = [...prevState.skills];
      updatedSkills[index] = {
        name: prevState.editSkillName,
        progress: prevState.editSkillProgress,
        notes: prevState.editSkillNotes.trim()
      };
      return {
        skills: updatedSkills,
        editingSkillIndex: null,
        editSkillName: '',
        editSkillProgress: 0,
        editSkillNotes: ''
      };
    });
  }

  handleCancelSkillEdit = () => {
    this.setState({
      editingSkillIndex: null,
      editSkillName: '',
      editSkillProgress: 0,
      editSkillNotes: ''
    });
  }

  handleSkillNameChange = (e) => {
    this.setState({ newSkillName: e.target.value });
  }

  handleSkillProgressChange = (e) => {
    this.setState({ newSkillProgress: Number(e.target.value) });
  }

  handleSkillNotesChange = (e) => {
    this.setState({ newSkillNotes: e.target.value });
  }

  handleEditSkillNameChange = (e) => {
    this.setState({ editSkillName: e.target.value });
  }

  handleEditSkillProgressChange = (e) => {
    this.setState({ editSkillProgress: Number(e.target.value) });
  }

  handleEditSkillNotesChange = (e) => {
    this.setState({ editSkillNotes: e.target.value });
  }

  render() {
    const { authMode, authUsername, authEmail, authPassword, authConfirmPassword, authError } = this.state;

    return (
      <div className='background'>
        {this.state.backgroundType === 'image' && (
          <div 
            className='background-image' 
            style={{ backgroundImage: `url(${this.state.backgroundSource})` }}
          ></div>
        )}
        {this.state.backgroundType === 'video' && (
          <video 
            className='background-video' 
            autoPlay 
            loop 
            muted 
            playsInline
          >
            <source src={this.state.backgroundSource} type='video/mp4' />
          </video>
        )}

        {this.state.showAuthPopup && (
          <div className='auth-popup'>
            <div className='auth-overlay'></div>
            <div className='auth-container'>
              <h2 className='auth-title'>
                {authMode === 'signin' ? 'Sign In' : 'Sign Up'}
              </h2>
              {authMode === 'signup' && (
                <input
                  type='text'
                  value={authUsername}
                  onChange={this.handleAuthUsernameChange}
                  placeholder='Username'
                  className='auth-input'
                  onKeyPress={(e) => e.key === 'Enter' && this.handleAuthSubmit()}
                />
              )}
              <input
                type='email'
                value={authEmail}
                onChange={this.handleAuthEmailChange}
                placeholder='Email'
                className='auth-input'
                onKeyPress={(e) => e.key === 'Enter' && this.handleAuthSubmit()}
              />
              <input
                type='password'
                value={authPassword}
                onChange={this.handleAuthPasswordChange}
                placeholder='Password'
                className='auth-input'
                onKeyPress={(e) => e.key === 'Enter' && this.handleAuthSubmit()}
              />
              {authMode === 'signup' && (
                <input
                  type='password'
                  value={authConfirmPassword}
                  onChange={this.handleAuthConfirmPasswordChange}
                  placeholder='Confirm Password'
                  className='auth-input'
                  onKeyPress={(e) => e.key === 'Enter' && this.handleAuthSubmit()}
                />
              )}
              {authError && (
                <p className='auth-error'>{authError}</p>
              )}
              <button onClick={this.handleAuthSubmit} className='auth-button'>
                {authMode === 'signin' ? 'Sign In' : 'Sign Up'}
              </button>
              <p className='auth-toggle'>
                {authMode === 'signin'
                  ? 'Need an account? '
                  : 'Already have an account? '}
                <span onClick={this.handleAuthModeToggle}>
                  {authMode === 'signin' ? 'Sign Up' : 'Sign In'}
                </span>
              </p>
            </div>
          </div>
        )}

        {this.state.showInitialView && !this.state.showAuthPopup && (
          <div className='initial-container'>
            
            <button 
              className='signin-button' 
              onClick={this.handleSignInButtonClick}
            >
              Sign In
            </button>
          </div>
        )}

        {!this.state.showAuthPopup && !this.state.showInitialView && (
          <>
            {this.state.showTopMenuBar && (
              <div className='top-menu-bar'>
                {this.state.topMenuItems.map((item, index) => (
                  <button
                    key={index}
                    className={`top-menu-item ${this.state.activeTopMenuItem === item ? 'active' : ''}`}
                    onClick={() => this.handleTopMenuClick(item)}
                  >
                    {item}
                  </button>
                ))}
              </div>
            )}

            {this.state.showTopMenuBar && this.state.activeTopMenuItem === 'Tasks' && (
              <div className='tasks-app'>
                <div className='tasks-container'>
                  <h2 className='tasks-title'>My Tasks</h2>
                  
                  <div className='add-task'>
                    <input
                      type='text'
                      value={this.state.newTaskText}
                      onChange={this.handleTaskTextChange}
                      placeholder='What do you need to do?'
                      className='task-input'
                      onKeyPress={(e) => e.key === 'Enter' && this.handleAddTask()}
                    />
                    <button onClick={this.handleAddTask} className='add-task-btn'>
                      Add Task
                    </button>
                  </div>

                  <div className='task-list'>
                    {this.state.taskItems.length === 0 ? (
                      <div className='empty-state'>
                        <p>No tasks yet. Add one above to get started!</p>
                      </div>
                    ) : (
                      this.state.taskItems.map(item => (
                        <div key={item.id} className={`task-item ${item.completed ? 'completed' : ''}`}>
                          <input
                            type='checkbox'
                            checked={item.completed}
                            onChange={() => this.handleToggleTask(item.id)}
                            className='task-checkbox'
                          />
                          <span className='task-text'>{item.text}</span>
                          <button
                            onClick={() => this.handleDeleteTask(item.id)}
                            className='delete-task-btn'
                            title='Delete task'
                          >
                            ×
                          </button>
                        </div>
                      ))
                    )}
                  </div>

                  {this.state.taskItems.length > 0 && (
                    <div className='task-stats'>
                      <span className='stat'>
                        Total: {this.state.taskItems.length}
                      </span>
                      <span className='stat'>
                        Completed: {this.state.taskItems.filter(item => item.completed).length}
                      </span>
                      <span className='stat'>
                        Remaining: {this.state.taskItems.filter(item => !item.completed).length}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            )}

            {this.state.showTopMenuBar && this.state.activeTopMenuItem === 'Resource Hub' && (
              <div className='resource-hub-container'>
                <h2 className='resource-hub-title'>Resource Hub</h2>
                <div className='add-resource'>
                  <input
                    type='text'
                    value={this.state.newResourceTitle}
                    onChange={this.handleResourceTitleChange}
                    placeholder='Resource Title'
                    className='resource-input'
                  />
                  <input
                    type='text'
                    value={this.state.newResourceUrl}
                    onChange={this.handleResourceUrlChange}
                    placeholder='Resource URL (e.g., www.example.com)'
                    className='resource-input'
                  />
                  <button onClick={this.handleAddResource} className='add-resource-btn'>
                    Add Resource
                  </button>
                </div>
                <div className='resource-menu-container' ref={this.resourceContainerRef}>
                  {this.state.resourceLinks.map((resource, index) => (
                    <div key={index} className='menu-card'>
                      <button 
                        className='delete-card-button' 
                        onClick={() => this.handleDeleteResource(index)}
                      >
                        ×
                      </button>
                      {this.state.editingResourceIndex === index ? (
                        <div className='edit-form'>
                          <input 
                            type='text' 
                            value={this.state.editResourceTitle} 
                            onChange={this.handleEditResourceTitleChange} 
                            placeholder='Resource Title' 
                            className='edit-input'
                          />
                          <input 
                            type='text' 
                            value={this.state.editResourceUrl} 
                            onChange={this.handleEditResourceUrlChange} 
                            placeholder='Resource URL' 
                            className='edit-input'
                          />
                          <div className='edit-buttons'>
                            <button 
                              className='save-button' 
                              onClick={() => this.handleSaveResourceEdit(index)}
                            >
                              Save
                            </button>
                            <button 
                              className='cancel-button' 
                              onClick={this.handleCancelResourceEdit}
                            >
                              Cancel
                            </button>
                          </div>
                        </div>
                      ) : (
                        <>
                          <h3 className='menu-title'>{resource.title}</h3>
                          <div className='card-actions'>
                            <a 
                              href={resource.url} 
                              target='_blank' 
                              rel='noopener noreferrer' 
                              className='visit-button'
                            >
                              Visit
                            </a>
                            <button 
                              className='edit-card-button' 
                              onClick={() => this.handleEditResource(index)}
                            >
                              Edit
                            </button>
                          </div>
                        </>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {this.state.showTopMenuBar && this.state.activeTopMenuItem === 'Skill Tracker' && (
              <div className='skill-tracker-container'>
                <h2 className='skill-tracker-title'>Skill Tracker</h2>
                <div className='add-skill'>
                  <input
                    type='text'
                    value={this.state.newSkillName}
                    onChange={this.handleSkillNameChange}
                    placeholder='Skill Name (e.g., Python)'
                    className='skill-input'
                    onKeyPress={(e) => e.key === 'Enter' && this.handleAddSkill()}
                  />
                  <div className='skill-progress'>
                    <label>Progress: {this.state.newSkillProgress}%</label>
                    <input
                      type='range'
                      min='0'
                      max='100'
                      value={this.state.newSkillProgress}
                      onChange={this.handleSkillProgressChange}
                      className='skill-slider'
                    />
                  </div>
                  <textarea
                    value={this.state.newSkillNotes}
                    onChange={this.handleSkillNotesChange}
                    placeholder='Notes (e.g., Completed 50 LeetCode problems)'
                    className='skill-notes'
                  />
                  <button onClick={this.handleAddSkill} className='add-skill-btn'>
                    Add Skill
                  </button>
                </div>
                <div className='skill-list'>
                  {this.state.skills.length === 0 ? (
                    <div className='empty-state'>
                      <p>No skills yet. Add one above to get started!</p>
                    </div>
                  ) : (
                    this.state.skills.map((skill, index) => (
                      <div key={index} className='skill-item'>
                        {this.state.editingSkillIndex === index ? (
                          <div className='edit-skill-form'>
                            <input
                              type='text'
                              value={this.state.editSkillName}
                              onChange={this.handleEditSkillNameChange}
                              placeholder='Skill Name'
                              className='skill-input'
                            />
                            <div className='skill-progress'>
                              <label>Progress: {this.state.editSkillProgress}%</label>
                              <input
                                type='range'
                                min='0'
                                max='100'
                                value={this.state.editSkillProgress}
                                onChange={this.handleEditSkillProgressChange}
                                className='skill-slider'
                              />
                            </div>
                            <textarea
                              value={this.state.editSkillNotes}
                              onChange={this.handleEditSkillNotesChange}
                              placeholder='Notes'
                              className='skill-notes'
                            />
                            <div className='edit-buttons'>
                              <button
                                className='save-button'
                                onClick={() => this.handleSaveSkillEdit(index)}
                              >
                                Save
                              </button>
                              <button
                                className='cancel-button'
                                onClick={this.handleCancelSkillEdit}
                              >
                                Cancel
                              </button>
                            </div>
                          </div>
                        ) : (
                          <>
                            <div className='skill-header'>
                              <h3>{skill.name}</h3>
                              <div className='skill-actions'>
                                <button
                                  className='edit-skill-button'
                                  onClick={() => this.handleEditSkill(index)}
                                >
                                  Edit
                                </button>
                                <button
                                  className='delete-skill-button'
                                  onClick={() => this.handleDeleteSkill(index)}
                                >
                                  ×
                                </button>
                              </div>
                            </div>
                            <div className='progress-bar'>
                              <div
                                className='progress-bar-fill'
                                style={{ width: `${skill.progress}%` }}
                              ></div>
                            </div>
                            <p className='skill-progress-text'>{skill.progress}%</p>
                            <p className='skill-notes-text'>{skill.notes || 'No notes'}</p>
                          </>
                        )}
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}

            {this.state.showTopMenuBar && this.state.activeTopMenuItem === 'Mock Interview' && (
              <div className='interview-container'>
                <h2 className='interview-title'>Mock Interview Simulator</h2>
                <div className='question-selector'>
                  <select onChange={(e) => this.handleGetQuestion(e.target.value)} className='category-select'>
                    <option value=''>Select Category</option>
                    <option value='Technical'>Technical</option>
                    <option value='HR'>HR</option>
                    <option value='Behavioral'>Behavioral</option>
                  </select>
                </div>
                {this.state.currentQuestion && (
                  <div className='question-box'>
                    <p>{this.state.currentQuestion}</p>
                    <textarea
                      value={this.state.userAnswer}
                      onChange={(e) => this.setState({ userAnswer: e.target.value })}
                      placeholder='Type your answer here...'
                      className='answer-input'
                    />
                    <button onClick={this.handleSubmitAnswer} className='submit-answer-btn'>Submit Answer</button>
                    {this.state.feedback && <p className='feedback'>{this.state.feedback}</p>}
                  </div>
                )}
              </div>
            )}

            {this.state.showTopMenuBar && this.state.activeTopMenuItem === 'AI Bot' && (
              <div className='ai-bot-container'>
                <h2 className='ai-bot-title'>AI Roadmap Generator</h2>
                <div className='add-goal'>
                  <input
                    type='text'
                    value={this.state.aiGoal}
                    onChange={this.handleAIGoalChange}
                    placeholder='Enter your goal (e.g., Learn Python)'
                    className='goal-input'
                    onKeyPress={(e) => e.key === 'Enter' && this.handleGenerateRoadmap()}
                  />
                  <button onClick={this.handleGenerateRoadmap} className='generate-roadmap-btn'>
                    Generate Roadmap
                  </button>
                </div>
                <div className='roadmap-list'>
                  {this.state.roadmapSteps.length === 0 ? (
                    <div className='empty-state'>
                      <p>Enter a goal above to generate a roadmap!</p>
                    </div>
                  ) : (
                    this.state.roadmapSteps.map((step, index) => (
                      <div key={index} className='roadmap-item'>
                        <span className='roadmap-step-number'>{index + 1}.</span>
                        <span className='roadmap-text'>{step}</span>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}

            {this.state.showMainImages && (
              <div className='image-container wiggle'>
                <img src="m1.png" className='m1' alt="Centered Image" />
                <img 
                  src="b2.png" 
                  className='b2-image' 
                  onClick={this.handleB2Click}
                  alt="Bottom Center Icon" 
               />
                
                <span className='image-text'>Welcome to Placement Prep Planner</span>
              </div>
            )}
            {this.state.showMenu && (
              <div className={`menu-wrapper ${this.state.menuPositionedAtTop ? 'menu-top-middle' : ''}`}>
                <div className='menu-container' ref={this.menuContainerRef}>
                  {this.state.menuItems.map((item, index) => (
                    <div key={index} className='menu-card'>
                      <button 
                        className='delete-card-button' 
                        onClick={() => this.handleDeleteCard(index)}
                      >
                        ×
                      </button>
                      {this.state.editingIndex === index ? (
                        <div className='edit-form'>
                          <input 
                            type='text' 
                            value={this.state.editTitle} 
                            onChange={this.handleTitleChange} 
                            placeholder='Card Title' 
                            className='edit-input'
                          />
                          <div className='edit-buttons'>
                            <button 
                              className='save-button' 
                              onClick={() => this.handleSaveEdit(index)}
                            >
                              Save
                            </button>
                            <button 
                              className='cancel-button' 
                              onClick={this.handleCancelEdit}
                            >
                              Cancel
                            </button>
                          </div>
                        </div>
                      ) : (
                        <>
                          <h3 className='menu-title'>{item.title}</h3>
                          <div className='card-actions'>
                            <button 
                              className='menu-button'
                              onClick={this.handleOpenCard}
                            >
                              OPEN
                            </button>
                            <button 
                              className='edit-card-button' 
                              onClick={() => this.handleEditCard(index)}
                            >
                              Edit
                            </button>
                          </div>
                        </>
                      )}
                    </div>
                  ))}
                </div>
                <button className='add-card-button' onClick={this.handleAddCard}>+</button>
              </div>
            )}
          </>
        )}
      </div>
    );
  }
}

export default App;