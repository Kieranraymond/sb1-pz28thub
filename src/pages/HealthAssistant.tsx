import React, { useState } from 'react';
import { Calculator, Heart, Target, Utensils, TrendingUp, Info, CheckCircle } from 'lucide-react';

const HealthAssistant = () => {
  const [activeTab, setActiveTab] = useState('bmi');
  const [results, setResults] = useState<any>({});

  // BMI Calculator
  const [bmiData, setBmiData] = useState({
    height: '',
    weight: '',
    unit: 'metric'
  });

  // Body Fat Calculator
  const [bodyFatData, setBodyFatData] = useState({
    gender: '',
    age: '',
    height: '',
    weight: '',
    neck: '',
    waist: '',
    hip: ''
  });

  // Calorie Calculator
  const [calorieData, setCalorieData] = useState({
    gender: '',
    age: '',
    height: '',
    weight: '',
    activity: '',
    goal: ''
  });

  // Meal Plan Generator
  const [mealPlanData, setMealPlanData] = useState({
    calories: '',
    diet: 'balanced',
    allergies: [],
    meals: '3'
  });

  const calculateBMI = () => {
    const weight = parseFloat(bmiData.weight);
    const height = parseFloat(bmiData.height);
    
    let bmi;
    if (bmiData.unit === 'metric') {
      bmi = weight / ((height / 100) ** 2);
    } else {
      bmi = (weight / (height ** 2)) * 703;
    }

    let category = '';
    let color = '';
    if (bmi < 18.5) {
      category = 'Underweight';
      color = 'blue';
    } else if (bmi < 25) {
      category = 'Normal weight';
      color = 'green';
    } else if (bmi < 30) {
      category = 'Overweight';
      color = 'yellow';
    } else {
      category = 'Obese';
      color = 'red';
    }

    setResults({
      ...results,
      bmi: {
        value: bmi.toFixed(1),
        category,
        color,
        recommendations: getBMIRecommendations(category)
      }
    });
  };

  const calculateBodyFat = () => {
    const { gender, age, height, weight, neck, waist, hip } = bodyFatData;
    
    // Navy method calculation
    let bodyFat;
    if (gender === 'male') {
      bodyFat = 495 / (1.0324 - 0.19077 * Math.log10(parseFloat(waist) - parseFloat(neck)) + 0.15456 * Math.log10(parseFloat(height))) - 450;
    } else {
      bodyFat = 495 / (1.29579 - 0.35004 * Math.log10(parseFloat(waist) + parseFloat(hip) - parseFloat(neck)) + 0.22100 * Math.log10(parseFloat(height))) - 450;
    }

    let category = '';
    let color = '';
    if (gender === 'male') {
      if (bodyFat < 6) { category = 'Essential fat'; color = 'blue'; }
      else if (bodyFat < 14) { category = 'Athletes'; color = 'green'; }
      else if (bodyFat < 18) { category = 'Fitness'; color = 'green'; }
      else if (bodyFat < 25) { category = 'Average'; color = 'yellow'; }
      else { category = 'Obese'; color = 'red'; }
    } else {
      if (bodyFat < 14) { category = 'Essential fat'; color = 'blue'; }
      else if (bodyFat < 21) { category = 'Athletes'; color = 'green'; }
      else if (bodyFat < 25) { category = 'Fitness'; color = 'green'; }
      else if (bodyFat < 32) { category = 'Average'; color = 'yellow'; }
      else { category = 'Obese'; color = 'red'; }
    }

    setResults({
      ...results,
      bodyFat: {
        value: bodyFat.toFixed(1),
        category,
        color
      }
    });
  };

  const calculateCalories = () => {
    const { gender, age, height, weight, activity, goal } = calorieData;
    
    // Mifflin-St Jeor Equation
    let bmr;
    if (gender === 'male') {
      bmr = 10 * parseFloat(weight) + 6.25 * parseFloat(height) - 5 * parseFloat(age) + 5;
    } else {
      bmr = 10 * parseFloat(weight) + 6.25 * parseFloat(height) - 5 * parseFloat(age) - 161;
    }

    const activityMultipliers = {
      sedentary: 1.2,
      light: 1.375,
      moderate: 1.55,
      very: 1.725,
      extra: 1.9
    };

    const tdee = bmr * activityMultipliers[activity as keyof typeof activityMultipliers];

    let targetCalories = tdee;
    if (goal === 'lose') targetCalories -= 500;
    else if (goal === 'gain') targetCalories += 500;

    setResults({
      ...results,
      calories: {
        bmr: Math.round(bmr),
        tdee: Math.round(tdee),
        target: Math.round(targetCalories),
        macros: {
          protein: Math.round(targetCalories * 0.3 / 4),
          carbs: Math.round(targetCalories * 0.4 / 4),
          fat: Math.round(targetCalories * 0.3 / 9)
        }
      }
    });
  };

  const generateMealPlan = () => {
    const calories = parseInt(mealPlanData.calories) || results.calories?.target || 2000;
    
    const mealPlans = {
      balanced: {
        breakfast: ['Oatmeal with berries and nuts', 'Greek yogurt with granola', 'Whole grain toast with avocado'],
        lunch: ['Grilled chicken salad', 'Quinoa bowl with vegetables', 'Turkey and hummus wrap'],
        dinner: ['Baked salmon with sweet potato', 'Lean beef stir-fry', 'Grilled chicken with quinoa'],
        snacks: ['Apple with almond butter', 'Greek yogurt', 'Mixed nuts']
      },
      keto: {
        breakfast: ['Eggs with bacon and spinach', 'Keto smoothie with MCT oil', 'Avocado and egg bowl'],
        lunch: ['Caesar salad with chicken', 'Tuna salad lettuce wraps', 'Zucchini noodles with pesto'],
        dinner: ['Ribeye steak with asparagus', 'Baked cod with broccoli', 'Pork chops with cauliflower'],
        snacks: ['Cheese and olives', 'Macadamia nuts', 'Pork rinds']
      },
      vegetarian: {
        breakfast: ['Veggie scramble with toast', 'Smoothie bowl with protein', 'Quinoa breakfast bowl'],
        lunch: ['Black bean bowl', 'Caprese sandwich', 'Lentil soup with bread'],
        dinner: ['Vegetable curry with rice', 'Pasta with marinara', 'Stuffed bell peppers'],
        snacks: ['Hummus with veggies', 'Trail mix', 'Fruit and nut bars']
      }
    };

    const selectedPlan = mealPlans[mealPlanData.diet as keyof typeof mealPlans];
    
    setResults({
      ...results,
      mealPlan: {
        calories,
        plan: selectedPlan,
        tips: [
          'Drink plenty of water throughout the day',
          'Include protein with every meal',
          'Fill half your plate with vegetables',
          'Choose whole grains over refined ones'
        ]
      }
    });
  };

  const getBMIRecommendations = (category: string) => {
    switch (category) {
      case 'Underweight':
        return [
          'Consider consulting with a healthcare provider',
          'Focus on nutrient-dense, calorie-rich foods',
          'Incorporate strength training to build muscle mass'
        ];
      case 'Normal weight':
        return [
          'Maintain your current healthy lifestyle',
          'Continue regular physical activity',
          'Focus on balanced nutrition'
        ];
      case 'Overweight':
        return [
          'Create a moderate calorie deficit',
          'Increase physical activity gradually',
          'Focus on whole foods and portion control'
        ];
      case 'Obese':
        return [
          'Consult with a healthcare provider',
          'Consider professional nutrition counseling',
          'Start with low-impact exercise activities'
        ];
      default:
        return [];
    }
  };

  const tabs = [
    { id: 'bmi', label: 'BMI Calculator', icon: <Calculator className="h-5 w-5" /> },
    { id: 'bodyfat', label: 'Body Fat %', icon: <Target className="h-5 w-5" /> },
    { id: 'calories', label: 'Calorie Needs', icon: <TrendingUp className="h-5 w-5" /> },
    { id: 'mealplan', label: 'Meal Planner', icon: <Utensils className="h-5 w-5" /> }
  ];

  return (
    <div className="py-20 bg-gray-50 min-h-screen">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            AI Health Assistant
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Get personalized health insights with our comprehensive suite of calculators and meal planning tools. 
            All calculations are based on scientifically proven formulas.
          </p>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap justify-center mb-8">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center space-x-2 px-6 py-3 m-1 rounded-lg font-medium transition-all duration-200 ${
                activeTab === tab.id
                  ? 'bg-blue-600 text-white shadow-lg'
                  : 'bg-white text-gray-600 hover:bg-blue-50 hover:text-blue-600'
              }`}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Calculator Forms */}
          <div className="bg-white rounded-xl shadow-lg p-8">
            {/* BMI Calculator */}
            {activeTab === 'bmi' && (
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-6">BMI Calculator</h2>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Units</label>
                    <div className="flex space-x-4">
                      <label className="flex items-center">
                        <input
                          type="radio"
                          value="metric"
                          checked={bmiData.unit === 'metric'}
                          onChange={(e) => setBmiData({...bmiData, unit: e.target.value})}
                          className="mr-2"
                        />
                        Metric (cm, kg)
                      </label>
                      <label className="flex items-center">
                        <input
                          type="radio"
                          value="imperial"
                          checked={bmiData.unit === 'imperial'}
                          onChange={(e) => setBmiData({...bmiData, unit: e.target.value})}
                          className="mr-2"
                        />
                        Imperial (in, lbs)
                      </label>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Height ({bmiData.unit === 'metric' ? 'cm' : 'inches'})
                    </label>
                    <input
                      type="number"
                      value={bmiData.height}
                      onChange={(e) => setBmiData({...bmiData, height: e.target.value})}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                      placeholder={bmiData.unit === 'metric' ? '170' : '67'}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Weight ({bmiData.unit === 'metric' ? 'kg' : 'lbs'})
                    </label>
                    <input
                      type="number"
                      value={bmiData.weight}
                      onChange={(e) => setBmiData({...bmiData, weight: e.target.value})}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                      placeholder={bmiData.unit === 'metric' ? '70' : '154'}
                    />
                  </div>
                  <button
                    onClick={calculateBMI}
                    disabled={!bmiData.height || !bmiData.weight}
                    className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-300 text-white py-3 rounded-lg font-semibold transition-colors duration-200"
                  >
                    Calculate BMI
                  </button>
                </div>
              </div>
            )}

            {/* Body Fat Calculator */}
            {activeTab === 'bodyfat' && (
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Body Fat Calculator</h2>
                <p className="text-sm text-gray-600 mb-4">
                  Uses the U.S. Navy circumference method for body fat estimation.
                </p>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Gender</label>
                    <select
                      value={bodyFatData.gender}
                      onChange={(e) => setBodyFatData({...bodyFatData, gender: e.target.value})}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                    >
                      <option value="">Select gender</option>
                      <option value="male">Male</option>
                      <option value="female">Female</option>
                    </select>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Age</label>
                      <input
                        type="number"
                        value={bodyFatData.age}
                        onChange={(e) => setBodyFatData({...bodyFatData, age: e.target.value})}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                        placeholder="30"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Height (cm)</label>
                      <input
                        type="number"
                        value={bodyFatData.height}
                        onChange={(e) => setBodyFatData({...bodyFatData, height: e.target.value})}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                        placeholder="170"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Weight (kg)</label>
                      <input
                        type="number"
                        value={bodyFatData.weight}
                        onChange={(e) => setBodyFatData({...bodyFatData, weight: e.target.value})}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                        placeholder="70"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Neck (cm)</label>
                      <input
                        type="number"
                        value={bodyFatData.neck}
                        onChange={(e) => setBodyFatData({...bodyFatData, neck: e.target.value})}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                        placeholder="37"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Waist (cm)</label>
                      <input
                        type="number"
                        value={bodyFatData.waist}
                        onChange={(e) => setBodyFatData({...bodyFatData, waist: e.target.value})}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                        placeholder="85"
                      />
                    </div>
                    {bodyFatData.gender === 'female' && (
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Hip (cm)</label>
                        <input
                          type="number"
                          value={bodyFatData.hip}
                          onChange={(e) => setBodyFatData({...bodyFatData, hip: e.target.value})}
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                          placeholder="95"
                        />
                      </div>
                    )}
                  </div>
                  <button
                    onClick={calculateBodyFat}
                    disabled={!bodyFatData.gender || !bodyFatData.height || !bodyFatData.weight || !bodyFatData.neck || !bodyFatData.waist}
                    className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-300 text-white py-3 rounded-lg font-semibold transition-colors duration-200"
                  >
                    Calculate Body Fat
                  </button>
                </div>
              </div>
            )}

            {/* Calorie Calculator */}
            {activeTab === 'calories' && (
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Daily Calorie Calculator</h2>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Gender</label>
                    <select
                      value={calorieData.gender}
                      onChange={(e) => setCalorieData({...calorieData, gender: e.target.value})}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                    >
                      <option value="">Select gender</option>
                      <option value="male">Male</option>
                      <option value="female">Female</option>
                    </select>
                  </div>
                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Age</label>
                      <input
                        type="number"
                        value={calorieData.age}
                        onChange={(e) => setCalorieData({...calorieData, age: e.target.value})}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                        placeholder="30"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Height (cm)</label>
                      <input
                        type="number"
                        value={calorieData.height}
                        onChange={(e) => setCalorieData({...calorieData, height: e.target.value})}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                        placeholder="170"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Weight (kg)</label>
                      <input
                        type="number"
                        value={calorieData.weight}
                        onChange={(e) => setCalorieData({...calorieData, weight: e.target.value})}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                        placeholder="70"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Activity Level</label>
                    <select
                      value={calorieData.activity}
                      onChange={(e) => setCalorieData({...calorieData, activity: e.target.value})}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                    >
                      <option value="">Select activity level</option>
                      <option value="sedentary">Sedentary (little/no exercise)</option>
                      <option value="light">Light (light exercise 1-3 days/week)</option>
                      <option value="moderate">Moderate (moderate exercise 3-5 days/week)</option>
                      <option value="very">Very Active (hard exercise 6-7 days/week)</option>
                      <option value="extra">Extra Active (very hard exercise, physical job)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Goal</label>
                    <select
                      value={calorieData.goal}
                      onChange={(e) => setCalorieData({...calorieData, goal: e.target.value})}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                    >
                      <option value="">Select goal</option>
                      <option value="lose">Lose Weight (-500 cal/day)</option>
                      <option value="maintain">Maintain Weight</option>
                      <option value="gain">Gain Weight (+500 cal/day)</option>
                    </select>
                  </div>
                  <button
                    onClick={calculateCalories}
                    disabled={!calorieData.gender || !calorieData.age || !calorieData.height || !calorieData.weight || !calorieData.activity || !calorieData.goal}
                    className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-300 text-white py-3 rounded-lg font-semibold transition-colors duration-200"
                  >
                    Calculate Calories
                  </button>
                </div>
              </div>
            )}

            {/* Meal Plan Generator */}
            {activeTab === 'mealplan' && (
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Meal Plan Generator</h2>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Daily Calories</label>
                    <input
                      type="number"
                      value={mealPlanData.calories}
                      onChange={(e) => setMealPlanData({...mealPlanData, calories: e.target.value})}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                      placeholder={results.calories?.target || "2000"}
                    />
                    {results.calories?.target && (
                      <p className="text-sm text-gray-500 mt-1">
                        Based on your calculation: {results.calories.target} calories
                      </p>
                    )}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Diet Type</label>
                    <select
                      value={mealPlanData.diet}
                      onChange={(e) => setMealPlanData({...mealPlanData, diet: e.target.value})}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                    >
                      <option value="balanced">Balanced Diet</option>
                      <option value="keto">Ketogenic</option>
                      <option value="vegetarian">Vegetarian</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Meals per Day</label>
                    <select
                      value={mealPlanData.meals}
                      onChange={(e) => setMealPlanData({...mealPlanData, meals: e.target.value})}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                    >
                      <option value="3">3 Meals</option>
                      <option value="5">5 Meals (3 + 2 Snacks)</option>
                      <option value="6">6 Small Meals</option>
                    </select>
                  </div>
                  <button
                    onClick={generateMealPlan}
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold transition-colors duration-200"
                  >
                    Generate Meal Plan
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Results Panel */}
          <div className="bg-white rounded-xl shadow-lg p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Results</h2>
            
            {/* BMI Results */}
            {results.bmi && activeTab === 'bmi' && (
              <div className="space-y-6">
                <div className="text-center">
                  <div className={`text-6xl font-bold mb-2 text-${results.bmi.color}-600`}>
                    {results.bmi.value}
                  </div>
                  <div className={`text-xl font-semibold mb-4 text-${results.bmi.color}-600`}>
                    {results.bmi.category}
                  </div>
                </div>
                
                <div className="bg-gray-50 p-6 rounded-lg">
                  <h3 className="text-lg font-semibold mb-3 flex items-center">
                    <Info className="h-5 w-5 mr-2 text-blue-600" />
                    Recommendations
                  </h3>
                  <ul className="space-y-2">
                    {results.bmi.recommendations.map((rec: string, index: number) => (
                      <li key={index} className="flex items-start space-x-2">
                        <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                        <span className="text-gray-700">{rec}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            {/* Body Fat Results */}
            {results.bodyFat && activeTab === 'bodyfat' && (
              <div className="space-y-6">
                <div className="text-center">
                  <div className={`text-6xl font-bold mb-2 text-${results.bodyFat.color}-600`}>
                    {results.bodyFat.value}%
                  </div>
                  <div className={`text-xl font-semibold mb-4 text-${results.bodyFat.color}-600`}>
                    {results.bodyFat.category}
                  </div>
                </div>
                
                <div className="bg-gray-50 p-6 rounded-lg">
                  <h3 className="text-lg font-semibold mb-3">Body Fat Ranges</h3>
                  <div className="space-y-2 text-sm">
                    <div>Essential Fat: 2-5% (Men), 10-13% (Women)</div>
                    <div>Athletes: 6-13% (Men), 14-20% (Women)</div>
                    <div>Fitness: 14-17% (Men), 21-24% (Women)</div>
                    <div>Average: 18-24% (Men), 25-31% (Women)</div>
                    <div>Obese: 25%+ (Men), 32%+ (Women)</div>
                  </div>
                </div>
              </div>
            )}

            {/* Calorie Results */}
            {results.calories && activeTab === 'calories' && (
              <div className="space-y-6">
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div>
                    <div className="text-2xl font-bold text-blue-600">{results.calories.bmr}</div>
                    <div className="text-sm text-gray-600">BMR</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-green-600">{results.calories.tdee}</div>
                    <div className="text-sm text-gray-600">TDEE</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-orange-600">{results.calories.target}</div>
                    <div className="text-sm text-gray-600">Target</div>
                  </div>
                </div>
                
                <div className="bg-gray-50 p-6 rounded-lg">
                  <h3 className="text-lg font-semibold mb-3">Daily Macronutrient Targets</h3>
                  <div className="grid grid-cols-3 gap-4 text-center">
                    <div>
                      <div className="text-xl font-bold text-red-600">{results.calories.macros.protein}g</div>
                      <div className="text-sm text-gray-600">Protein (30%)</div>
                    </div>
                    <div>
                      <div className="text-xl font-bold text-yellow-600">{results.calories.macros.carbs}g</div>
                      <div className="text-sm text-gray-600">Carbs (40%)</div>
                    </div>
                    <div>
                      <div className="text-xl font-bold text-blue-600">{results.calories.macros.fat}g</div>
                      <div className="text-sm text-gray-600">Fat (30%)</div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Meal Plan Results */}
            {results.mealPlan && activeTab === 'mealplan' && (
              <div className="space-y-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-600 mb-2">{results.mealPlan.calories} Calories</div>
                  <div className="text-lg text-gray-600">Daily Meal Plan</div>
                </div>
                
                {Object.entries(results.mealPlan.plan).map(([mealType, meals]) => (
                  <div key={mealType} className="bg-gray-50 p-4 rounded-lg">
                    <h3 className="text-lg font-semibold mb-3 capitalize">{mealType}</h3>
                    <ul className="space-y-2">
                      {(meals as string[]).map((meal: string, index: number) => (
                        <li key={index} className="flex items-center space-x-2">
                          <CheckCircle className="h-4 w-4 text-green-500" />
                          <span className="text-gray-700">{meal}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
                
                <div className="bg-blue-50 p-4 rounded-lg">
                  <h3 className="text-lg font-semibold mb-3 text-blue-900">Nutrition Tips</h3>
                  <ul className="space-y-2">
                    {results.mealPlan.tips.map((tip: string, index: number) => (
                      <li key={index} className="flex items-center space-x-2">
                        <Heart className="h-4 w-4 text-blue-600" />
                        <span className="text-blue-800">{tip}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            {/* Empty State */}
            {Object.keys(results).length === 0 && (
              <div className="text-center py-12">
                <div className="bg-gray-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Calculator className="h-10 w-10 text-gray-400" />
                </div>
                <p className="text-gray-500">
                  Fill out the form on the left to get your personalized health insights.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default HealthAssistant;