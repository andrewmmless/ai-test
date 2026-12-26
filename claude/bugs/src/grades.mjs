// A course: { categories: [{ name, weight, dropLowest, scores: [{ earned, possible }] }] }

export function categoryPercent(category) {
  let scores = [...category.scores];
  if (!scores.length) return null;
  if (category.dropLowest && scores.length > 1) {
    scores.sort((a, b) => a.earned / a.possible - b.earned / b.possible);
    scores = scores.slice(1);
  }
  const earned = scores.reduce((sum, score) => sum + score.earned, 0);
  const possible = scores.reduce((sum, score) => sum + score.possible, 0);
  return earned / possible * 100;
}

function totals(categories) {
  let points = 0, weight = 0;
  for (const category of categories) {
    const value = categoryPercent(category);
    if (value == null) continue;
    points += value * category.weight;
    weight += category.weight;
  }
  return { points, weight };
}

export function courseGrade(course) {
  const { points, weight } = totals(course.categories);
  return weight ? points / weight : null;
}

// The final exam percent that brings the course to `target`. The final is the category named "Final".
export function neededOnFinal(course, target) {
  const final = course.categories.find(category => category.name === 'Final');
  if (!final) return null;
  // Ungraded categories stay out, as in courseGrade, so only graded weight counts.
  const { points, weight } = totals(course.categories.filter(category => category !== final));
  return (target * (weight + final.weight) - points) / final.weight;
}
