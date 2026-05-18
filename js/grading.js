
function getGrade(marks) {
  if (marks === "" || marks === null || marks === undefined || isNaN(marks)) {
    return { grade: "--", gpa: null, cls: "grade-none" };
  }

  const m = parseFloat(marks);

  if (m < 0 || m > 100) {
    return { grade: "??", gpa: null, cls: "grade-none" };
  }

  if (m >= 80) return { grade: "A+", gpa: 4.00, cls: "grade-ap" };
  if (m >= 75) return { grade: "A",  gpa: 3.75, cls: "grade-a"  };
  if (m >= 70) return { grade: "A-", gpa: 3.50, cls: "grade-am" };
  if (m >= 65) return { grade: "B+", gpa: 3.25, cls: "grade-bp" };
  if (m >= 60) return { grade: "B",  gpa: 3.00, cls: "grade-b"  };
  if (m >= 55) return { grade: "B-", gpa: 2.75, cls: "grade-bm" };
  if (m >= 50) return { grade: "C+", gpa: 2.50, cls: "grade-cp" };
  if (m >= 45) return { grade: "C",  gpa: 2.25, cls: "grade-c"  };
  if (m >= 40) return { grade: "D",  gpa: 2.00, cls: "grade-d"  };

  return { grade: "F", gpa: 0.00, cls: "grade-f" };
}


function getStatusInfo(gpa, hasAnyMark) {
  if (!hasAnyMark) {
    return { text: "⚠️ Please enter at least one mark", cls: "status-warn" };
  }
  if (gpa >= 3.50) return { text: "🏆 Excellent Performance!",              cls: "status-pass" };
  if (gpa >= 3.00) return { text: "✅ Very Good Performance!",              cls: "status-pass" };
  if (gpa >= 2.50) return { text: "⚠️ Satisfactory — Above Minimum (2.50)",cls: "status-warn" };
  if (gpa >  0.00) return { text: "❌ Below Graduation Requirement (2.50)", cls: "status-fail" };
  return { text: "Enter valid marks", cls: "status-warn" };
}