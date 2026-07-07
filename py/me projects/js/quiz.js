// Quiz.js - Additional quiz utilities and helpers

class QuizManager {
  constructor() {
    this.quizzes = [];
    this.currentQuiz = null;
  }

  createQuiz(categoryId) {
    const category = CATEGORIES.find((c) => c.id === categoryId);
    if (!category) return null;

    this.currentQuiz = {
      id: Date.now(),
      categoryId: categoryId,
      categoryName: category.name,
      questions: [...category.questions],
      startTime: new Date(),
      endTime: null,
      answers: {},
      status: "active",
    };

    return this.currentQuiz;
  }

  submitAnswer(questionIndex, answerIndex) {
    if (!this.currentQuiz) return false;
    this.currentQuiz.answers[questionIndex] = answerIndex;
    return true;
  }

  finishQuiz() {
    if (!this.currentQuiz) return null;

    this.currentQuiz.endTime = new Date();
    this.currentQuiz.status = "completed";

    const results = this.calculateResults(this.currentQuiz);
    this.quizzes.push(this.currentQuiz);

    return results;
  }

  calculateResults(quiz) {
    let correct = 0;
    const total = quiz.questions.length;

    quiz.questions.forEach((question, index) => {
      const userAnswer = quiz.answers[index];
      if (userAnswer === question.correctAnswer) {
        correct++;
      }
    });

    const percentage = Math.round((correct / total) * 100);
    const duration = (quiz.endTime - quiz.startTime) / 1000; // in seconds

    return {
      quizId: quiz.id,
      categoryId: quiz.categoryId,
      categoryName: quiz.categoryName,
      correct: correct,
      total: total,
      percentage: percentage,
      duration: duration,
      passed: percentage >= 60,
      date: quiz.endTime,
    };
  }

  getQuizHistory() {
    return this.quizzes;
  }

  getStats() {
    if (this.quizzes.length === 0) {
      return {
        totalQuizzes: 0,
        totalCorrect: 0,
        totalQuestions: 0,
        averagePercentage: 0,
        passedQuizzes: 0,
        failedQuizzes: 0,
        bestScore: 0,
        worstScore: 0,
      };
    }

    let totalCorrect = 0;
    let totalQuestions = 0;
    let passedCount = 0;
    let scores = [];

    this.quizzes.forEach((quiz) => {
      const results = this.calculateResults(quiz);
      totalCorrect += results.correct;
      totalQuestions += results.total;
      if (results.passed) passedCount++;
      scores.push(results.percentage);
    });

    return {
      totalQuizzes: this.quizzes.length,
      totalCorrect: totalCorrect,
      totalQuestions: totalQuestions,
      averagePercentage: Math.round((totalCorrect / totalQuestions) * 100),
      passedQuizzes: passedCount,
      failedQuizzes: this.quizzes.length - passedCount,
      bestScore: Math.max(...scores),
      worstScore: Math.min(...scores),
    };
  }

  getCategoryStats(categoryId) {
    const categoryQuizzes = this.quizzes.filter(
      (q) => q.categoryId === categoryId,
    );

    if (categoryQuizzes.length === 0) {
      return null;
    }

    let totalCorrect = 0;
    let totalQuestions = 0;
    let passedCount = 0;

    categoryQuizzes.forEach((quiz) => {
      const results = this.calculateResults(quiz);
      totalCorrect += results.correct;
      totalQuestions += results.total;
      if (results.passed) passedCount++;
    });

    return {
      categoryId: categoryId,
      attemptCount: categoryQuizzes.length,
      totalCorrect: totalCorrect,
      totalQuestions: totalQuestions,
      averagePercentage: Math.round((totalCorrect / totalQuestions) * 100),
      passedCount: passedCount,
      failedCount: categoryQuizzes.length - passedCount,
      lastAttempt: categoryQuizzes[categoryQuizzes.length - 1].endTime,
    };
  }
}

// Question randomizer
class QuestionRandomizer {
  static shuffleArray(array) {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
  }

  static getRandomQuestions(questions, count) {
    if (count >= questions.length) {
      return this.shuffleArray(questions);
    }

    const shuffled = this.shuffleArray(questions);
    return shuffled.slice(0, count);
  }

  static shuffleAnswers(question) {
    const shuffledAnswers = this.shuffleArray(question.answers);
    const newCorrectAnswerIndex = shuffledAnswers.indexOf(
      question.answers[question.correctAnswer],
    );

    return {
      ...question,
      answers: shuffledAnswers,
      correctAnswer: newCorrectAnswerIndex,
    };
  }
}

// Difficulty calculator
class DifficultyCalculator {
  static calculateQuestionDifficulty(questionId, allResults) {
    const results = allResults.filter(
      (r) => r.answers[questionId] !== undefined,
    );

    if (results.length === 0) {
      return "medium"; // Default difficulty
    }

    let correctCount = 0;
    results.forEach((result) => {
      // This is a simplified version
      // In a real app, you'd need to check if the answer was correct
      correctCount++;
    });

    const correctPercentage = (correctCount / results.length) * 100;

    if (correctPercentage >= 80) {
      return "easy";
    } else if (correctPercentage >= 50) {
      return "medium";
    } else {
      return "hard";
    }
  }

  static calculateCategoryDifficulty(categoryId, allResults) {
    const categoryResults = allResults.filter(
      (r) => r.categoryId === categoryId,
    );

    if (categoryResults.length === 0) {
      return "unknown";
    }

    const avgPercentage =
      categoryResults.reduce((sum, r) => sum + r.percentage, 0) /
      categoryResults.length;

    if (avgPercentage >= 75) {
      return "easy";
    } else if (avgPercentage >= 50) {
      return "medium";
    } else {
      return "hard";
    }
  }
}

// Timer utilities
class TimerUtils {
  static formatDuration(seconds) {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;

    if (hours > 0) {
      return `${hours}h ${minutes}m ${secs}s`;
    } else if (minutes > 0) {
      return `${minutes}m ${secs}s`;
    } else {
      return `${secs}s`;
    }
  }

  static getHumanReadableTime(date) {
    const now = new Date();
    const diff = now - date;

    const seconds = Math.floor(diff / 1000);
    const minutes = Math.floor(seconds / 60);
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);

    if (days > 0) {
      return `${days} days ago`;
    } else if (hours > 0) {
      return `${hours} hours ago`;
    } else if (minutes > 0) {
      return `${minutes} minutes ago`;
    } else {
      return "Just now";
    }
  }
}

// Validation utilities
class ValidationUtils {
  static isValidAnswer(questionIndex, answerIndex, category) {
    if (questionIndex < 0 || questionIndex >= category.questions.length) {
      return false;
    }

    const question = category.questions[questionIndex];
    if (answerIndex < 0 || answerIndex >= question.answers.length) {
      return false;
    }

    return true;
  }

  static isValidCategory(categoryId) {
    return CATEGORIES.some((c) => c.id === categoryId);
  }

  static validateQuizResults(results) {
    return (
      results.categoryId &&
      typeof results.correct === "number" &&
      typeof results.total === "number" &&
      typeof results.percentage === "number" &&
      results.percentage >= 0 &&
      results.percentage <= 100 &&
      results.correct >= 0 &&
      results.correct <= results.total
    );
  }
}

// Create global quiz manager instance
const quizManager = new QuizManager();

// Export for use in other files
if (typeof module !== "undefined" && module.exports) {
  module.exports = {
    QuizManager,
    QuestionRandomizer,
    DifficultyCalculator,
    TimerUtils,
    ValidationUtils,
  };
}
