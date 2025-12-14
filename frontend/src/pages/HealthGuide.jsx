import React, { useState } from 'react';
import './HealthGuide.css';

const HealthGuide = () => {
  const [activeSection, setActiveSection] = useState('overview');

  const sections = [
    { id: 'overview', label: '📋 Overview', icon: '📋' },
    { id: 'exercise', label: '💪 Exercise', icon: '💪' },
    { id: 'intensity', label: '🔥 Intensity', icon: '🔥' },
    { id: 'diet', label: '🥗 Diet', icon: '🥗' },
    { id: 'steps', label: '🚶 Walking Steps', icon: '🚶' },
    { id: 'importance', label: '⭐ Why It Matters', icon: '⭐' }
  ];

  return (
    <div className="health-guide-page">
      <div className="guide-header">
        <h1>🏥 Health & Fitness Guide</h1>
        <p className="guide-subtitle">Essential information for a healthy lifestyle</p>
      </div>

      <div className="guide-container">
        <div className="guide-sidebar">
          <h3>Quick Navigation</h3>
          <nav className="guide-nav">
            {sections.map((section) => (
              <button
                key={section.id}
                className={`nav-item ${activeSection === section.id ? 'active' : ''}`}
                onClick={() => setActiveSection(section.id)}
              >
                <span className="nav-icon">{section.icon}</span>
                <span className="nav-label">{section.label}</span>
              </button>
            ))}
          </nav>
        </div>

        <div className="guide-content">
          {activeSection === 'overview' && (
            <div className="content-section">
              <h2>📋 Health & Fitness Overview</h2>
              <div className="guide-image-placeholder">
                <span>Health Overview Image</span>
              </div>
              <div className="info-card">
                <h3>What is a Healthy Lifestyle?</h3>
                <p>
                  A healthy lifestyle is a combination of regular physical activity, balanced nutrition,
                  adequate rest, and mental well-being. It's not about perfection, but about making
                  consistent choices that support your physical and mental health.
                </p>
              </div>
              <div className="info-card">
                <h3>Key Components</h3>
                <ul className="component-list">
                  <li>
                    <span className="component-icon">💪</span>
                    <div>
                      <strong>Regular Exercise</strong>
                      <p>150 minutes of moderate-intensity or 75 minutes of vigorous activity per week</p>
                    </div>
                  </li>
                  <li>
                    <span className="component-icon">🥗</span>
                    <div>
                      <strong>Balanced Diet</strong>
                      <p>Nutrient-rich foods, proper hydration, and portion control</p>
                    </div>
                  </li>
                  <li>
                    <span className="component-icon">😴</span>
                    <div>
                      <strong>Adequate Sleep</strong>
                      <p>7-9 hours of quality sleep per night for adults</p>
                    </div>
                  </li>
                  <li>
                    <span className="component-icon">🧘</span>
                    <div>
                      <strong>Mental Health</strong>
                      <p>Stress management, mindfulness, and social connections</p>
                    </div>
                  </li>
                </ul>
              </div>
            </div>
          )}

          {activeSection === 'exercise' && (
            <div className="content-section">
              <h2>💪 Exercise Essentials</h2>
              <div className="guide-image-placeholder">
                <span>Exercise Types Visual</span>
              </div>

              <div className="info-card">
                <h3>Types of Exercise</h3>
                <div className="exercise-types">
                  <div className="type-card">
                    <span className="type-icon">🏃</span>
                    <h4>Cardiovascular (Cardio)</h4>
                    <p>Improves heart health and endurance</p>
                    <ul>
                      <li>Running, jogging, cycling</li>
                      <li>Swimming, dancing</li>
                      <li>Brisk walking, hiking</li>
                    </ul>
                  </div>
                  <div className="type-card">
                    <span className="type-icon">🏋️</span>
                    <h4>Strength Training</h4>
                    <p>Builds muscle and bone density</p>
                    <ul>
                      <li>Weight lifting</li>
                      <li>Bodyweight exercises</li>
                      <li>Resistance bands</li>
                    </ul>
                  </div>
                  <div className="type-card">
                    <span className="type-icon">🧘</span>
                    <h4>Flexibility & Balance</h4>
                    <p>Improves mobility and prevents injury</p>
                    <ul>
                      <li>Yoga, Pilates</li>
                      <li>Stretching routines</li>
                      <li>Tai Chi</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="info-card">
                <h3>Recommended Exercise Guidelines</h3>
                <div className="guidelines">
                  <div className="guideline-item">
                    <span className="guideline-number">150</span>
                    <div>
                      <strong>Minutes per Week</strong>
                      <p>Moderate-intensity aerobic activity (brisk walking, cycling)</p>
                    </div>
                  </div>
                  <div className="guideline-item">
                    <span className="guideline-number">75</span>
                    <div>
                      <strong>Minutes per Week</strong>
                      <p>Vigorous-intensity aerobic activity (running, HIIT)</p>
                    </div>
                  </div>
                  <div className="guideline-item">
                    <span className="guideline-number">2+</span>
                    <div>
                      <strong>Days per Week</strong>
                      <p>Strength training exercises for all major muscle groups</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="info-card highlight">
                <h3>💡 Exercise Benefits</h3>
                <ul className="benefits-list">
                  <li>Strengthens heart and cardiovascular system</li>
                  <li>Builds and maintains muscle mass</li>
                  <li>Improves bone density and joint health</li>
                  <li>Boosts metabolism and aids weight management</li>
                  <li>Enhances mood and reduces stress</li>
                  <li>Improves sleep quality</li>
                  <li>Increases energy levels</li>
                </ul>
              </div>
            </div>
          )}

          {activeSection === 'intensity' && (
            <div className="content-section">
              <h2>🔥 Exercise Intensity Levels</h2>

              <div className="info-card">
                <h3>Understanding Intensity</h3>
                <p>
                  Exercise intensity refers to how hard your body works during physical activity.
                  It's measured by heart rate, breathing rate, and perceived exertion. Understanding
                  intensity helps you train effectively and safely.
                </p>
              </div>

              <div className="intensity-levels">
                <div className="intensity-card low">
                  <div className="intensity-header">
                    <span className="intensity-icon">🟢</span>
                    <h3>Light Intensity</h3>
                  </div>
                  <div className="intensity-details">
                    <p><strong>Heart Rate:</strong> 50-60% of max</p>
                    <p><strong>Breathing:</strong> Easy, can hold conversation</p>
                    <p><strong>Examples:</strong> Slow walking, gentle yoga, stretching</p>
                    <p><strong>Duration:</strong> Can be sustained for long periods</p>
                  </div>
                </div>

                <div className="intensity-card moderate">
                  <div className="intensity-header">
                    <span className="intensity-icon">🟡</span>
                    <h3>Moderate Intensity</h3>
                  </div>
                  <div className="intensity-details">
                    <p><strong>Heart Rate:</strong> 60-70% of max</p>
                    <p><strong>Breathing:</strong> Noticeable, can speak in short sentences</p>
                    <p><strong>Examples:</strong> Brisk walking, cycling, dancing, swimming</p>
                    <p><strong>Duration:</strong> 30-60 minutes recommended</p>
                  </div>
                </div>

                <div className="intensity-card vigorous">
                  <div className="intensity-header">
                    <span className="intensity-icon">🔴</span>
                    <h3>Vigorous Intensity</h3>
                  </div>
                  <div className="intensity-details">
                    <p><strong>Heart Rate:</strong> 70-85% of max</p>
                    <p><strong>Breathing:</strong> Heavy, difficult to speak</p>
                    <p><strong>Examples:</strong> Running, HIIT, competitive sports</p>
                    <p><strong>Duration:</strong> 20-30 minutes recommended</p>
                  </div>
                </div>
              </div>

              <div className="info-card">
                <h3>Calculating Your Target Heart Rate</h3>
                <div className="calculation-box">
                  <p><strong>Maximum Heart Rate:</strong> 220 - Your Age</p>
                  <p><strong>Moderate Zone:</strong> 50-70% of max</p>
                  <p><strong>Vigorous Zone:</strong> 70-85% of max</p>
                  <p className="note">💡 Use a heart rate monitor or fitness tracker for accuracy</p>
                </div>
              </div>
            </div>
          )}

          {activeSection === 'diet' && (
            <div className="content-section">
              <h2>🥗 Nutrition & Diet Guidelines</h2>
              <div className="guide-image-placeholder">
                <span>Balanced Diet Plate Visual</span>
              </div>

              <div className="info-card">
                <h3>Balanced Nutrition Principles</h3>
                <p>
                  A healthy diet provides your body with essential nutrients while maintaining
                  appropriate calorie intake. It's about quality, quantity, and variety.
                </p>
              </div>

              <div className="diet-pyramid">
                <div className="pyramid-level">
                  <span className="level-icon">🍎</span>
                  <h4>Fruits & Vegetables</h4>
                  <p>5-9 servings daily</p>
                  <p className="level-desc">Rich in vitamins, minerals, and fiber</p>
                </div>
                <div className="pyramid-level">
                  <span className="level-icon">🌾</span>
                  <h4>Whole Grains</h4>
                  <p>6-8 servings daily</p>
                  <p className="level-desc">Complex carbohydrates for energy</p>
                </div>
                <div className="pyramid-level">
                  <span className="level-icon">🥛</span>
                  <h4>Protein Sources</h4>
                  <p>2-3 servings daily</p>
                  <p className="level-desc">Lean meats, fish, beans, nuts, dairy</p>
                </div>
                <div className="pyramid-level">
                  <span className="level-icon">💧</span>
                  <h4>Hydration</h4>
                  <p>8-10 glasses daily</p>
                  <p className="level-desc">Water is essential for all body functions</p>
                </div>
              </div>

              <div className="info-card">
                <h3>Macronutrients Breakdown</h3>
                <div className="macros">
                  <div className="macro-card">
                    <h4>🥩 Proteins (25-35%)</h4>
                    <p>Essential for muscle repair and growth</p>
                    <p><strong>Sources:</strong> Chicken, fish, eggs, legumes, tofu</p>
                  </div>
                  <div className="macro-card">
                    <h4>🍞 Carbohydrates (45-65%)</h4>
                    <p>Primary energy source for your body</p>
                    <p><strong>Sources:</strong> Whole grains, fruits, vegetables, oats</p>
                  </div>
                  <div className="macro-card">
                    <h4>🥑 Fats (20-35%)</h4>
                    <p>Important for hormone production and nutrient absorption</p>
                    <p><strong>Sources:</strong> Avocado, nuts, olive oil, fatty fish</p>
                  </div>
                </div>
              </div>

              <div className="info-card highlight">
                <h3>💡 Healthy Eating Tips</h3>
                <ul className="tips-list">
                  <li>Eat a variety of colorful fruits and vegetables</li>
                  <li>Choose whole grains over refined grains</li>
                  <li>Include lean protein in every meal</li>
                  <li>Limit processed foods and added sugars</li>
                  <li>Stay hydrated throughout the day</li>
                  <li>Practice portion control</li>
                  <li>Don't skip meals - eat regularly</li>
                  <li>Cook at home more often</li>
                </ul>
              </div>
            </div>
          )}

          {activeSection === 'steps' && (
            <div className="content-section">
              <h2>🚶 Walking Steps & Daily Activity</h2>

              <div className="info-card">
                <h3>Why 10,000 Steps?</h3>
                <p>
                  The 10,000 steps per day goal is a popular benchmark for daily physical activity.
                  While individual needs vary, this target helps ensure you're getting enough
                  movement throughout the day.
                </p>
              </div>

              <div className="steps-goals">
                <div className="step-card">
                  <span className="step-icon">🏃</span>
                  <h3>10,000 Steps</h3>
                  <p className="step-desc">Recommended Daily Goal</p>
                  <p className="step-details">Approximately 5 miles or 8 kilometers</p>
                  <p className="step-calories">~400-500 calories burned</p>
                </div>
                <div className="step-card">
                  <span className="step-icon">🚶</span>
                  <h3>7,500 Steps</h3>
                  <p className="step-desc">Good for Beginners</p>
                  <p className="step-details">Approximately 3.5 miles</p>
                  <p className="step-calories">~300-350 calories burned</p>
                </div>
                <div className="step-card">
                  <span className="step-icon">🏃‍♂️</span>
                  <h3>12,000+ Steps</h3>
                  <p className="step-desc">Active Lifestyle</p>
                  <p className="step-details">For weight loss or high activity</p>
                  <p className="step-calories">~500-600 calories burned</p>
                </div>
              </div>

              <div className="info-card">
                <h3>Benefits of Walking</h3>
                <div className="walking-benefits">
                  <div className="benefit-item">
                    <span className="benefit-icon">❤️</span>
                    <div>
                      <strong>Heart Health</strong>
                      <p>Reduces risk of cardiovascular disease</p>
                    </div>
                  </div>
                  <div className="benefit-item">
                    <span className="benefit-icon">⚖️</span>
                    <div>
                      <strong>Weight Management</strong>
                      <p>Burns calories and maintains metabolism</p>
                    </div>
                  </div>
                  <div className="benefit-item">
                    <span className="benefit-icon">🧠</span>
                    <div>
                      <strong>Mental Health</strong>
                      <p>Reduces stress and improves mood</p>
                    </div>
                  </div>
                  <div className="benefit-item">
                    <span className="benefit-icon">💪</span>
                    <div>
                      <strong>Bone Strength</strong>
                      <p>Helps maintain bone density</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="info-card">
                <h3>Tips to Increase Daily Steps</h3>
                <ul className="steps-tips">
                  <li>Take the stairs instead of elevators</li>
                  <li>Park farther away from destinations</li>
                  <li>Take walking breaks during work</li>
                  <li>Walk during phone calls</li>
                  <li>Use a pedometer or fitness tracker</li>
                  <li>Walk to nearby places instead of driving</li>
                  <li>Take evening walks after dinner</li>
                  <li>Join walking groups or challenges</li>
                </ul>
              </div>
            </div>
          )}

          {activeSection === 'importance' && (
            <div className="content-section">
              <h2>⭐ Why Health & Fitness Matter</h2>

              <div className="info-card highlight">
                <h3>💡 The Big Picture</h3>
                <p>
                  Maintaining good health and fitness isn't just about looking good - it's about
                  living a longer, happier, and more productive life. Every choice you make
                  contributes to your overall well-being.
                </p>
              </div>

              <div className="importance-grid">
                <div className="importance-card">
                  <span className="importance-icon">⏰</span>
                  <h3>Longevity</h3>
                  <p>Regular exercise and healthy eating can add years to your life. Studies show that active people live 3-5 years longer on average.</p>
                </div>
                <div className="importance-card">
                  <span className="importance-icon">🛡️</span>
                  <h3>Disease Prevention</h3>
                  <p>Reduces risk of heart disease, diabetes, stroke, and certain cancers by up to 50%.</p>
                </div>
                <div className="importance-card">
                  <span className="importance-icon">🧠</span>
                  <h3>Mental Health</h3>
                  <p>Exercise releases endorphins, reduces anxiety and depression, and improves cognitive function.</p>
                </div>
                <div className="importance-card">
                  <span className="importance-icon">⚡</span>
                  <h3>Energy & Productivity</h3>
                  <p>Regular physical activity increases energy levels and improves focus, making you more productive.</p>
                </div>
                <div className="importance-card">
                  <span className="importance-icon">😊</span>
                  <h3>Quality of Life</h3>
                  <p>Better sleep, improved mood, increased confidence, and enhanced daily functioning.</p>
                </div>
                <div className="importance-card">
                  <span className="importance-icon">💰</span>
                  <h3>Economic Benefits</h3>
                  <p>Reduces healthcare costs, fewer sick days, and better work performance.</p>
                </div>
              </div>

              <div className="info-card">
                <h3>📊 The Numbers Don't Lie</h3>
                <div className="stats-grid">
                  <div className="stat-box">
                    <span className="stat-number">30%</span>
                    <p>Reduction in heart disease risk with regular exercise</p>
                  </div>
                  <div className="stat-box">
                    <span className="stat-number">40%</span>
                    <p>Lower risk of type 2 diabetes with healthy lifestyle</p>
                  </div>
                  <div className="stat-box">
                    <span className="stat-number">25%</span>
                    <p>Reduced risk of depression with regular physical activity</p>
                  </div>
                  <div className="stat-box">
                    <span className="stat-number">50%</span>
                    <p>Lower risk of certain cancers with exercise and diet</p>
                  </div>
                </div>
              </div>

              <div className="info-card highlight">
                <h3>🎯 Start Today</h3>
                <p>
                  Remember, you don't have to be perfect. Small, consistent changes lead to big results.
                  Start with one healthy habit and build from there. Every step counts, every healthy
                  meal matters, and every workout makes a difference.
                </p>
                <p className="motivation-text">
                  <strong>Your future self will thank you for the choices you make today! 💪</strong>
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default HealthGuide;

