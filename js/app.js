
const GROUP_LABELS = {
  "I":     "Option I — Choose ONE pair",
  "II":    "Option II — Choose ONE course",
  "extra": "Additional Optional",
  "IV-V":  "Option IV / V — Choose pairs",
  "VI":    "Option VI — Choose ONE course",
  "other": "Optional",
};

function loadTerm() {
  // Reset term dropdown
  document.getElementById("termSelect").value = "";

  // Clear courses and result
  showEmptyState("Now select a Term to load courses");
  hideResult();
}


function loadCourses() {
  const year = document.getElementById("yearSelect").value;
  const term = document.getElementById("termSelect").value;

  if (!year || !term) return;

  const key  = `${year}-${term}`;
  const data = curriculum[key];

  if (!data) {
    showEmptyState("No data found for this selection.");
    return;
  }

  renderCourses(data);
  hideResult();
}

function renderCourses(data) {
  const coreCourses     = data.courses.filter(c => c.status === "Core");
  const optionalCourses = data.courses.filter(c => c.status === "Optional");

  let html = `
    <div class="courses-section">
      <h2>📖 ${data.label}</h2>
      <div class="term-info">
        Minimum Credits to Complete:
        <strong style="color:#00d4ff;">${data.minCredits}</strong>
      </div>`;

  if (data.note) {
    html += `<div class="optional-note">⚡ ${data.note}</div>`;
  }

  if (coreCourses.length > 0) {
    html += `<div class="option-group-header" style="color:#00d4ff;">✅ CORE COURSES</div>`;
    coreCourses.forEach((course, idx) => {
      html += buildCourseRow(course, `core_${idx}`, true);
    });
  }

  if (optionalCourses.length > 0) {
    html += `<hr class="section-divider">
             <div class="option-group-header">
               ⭐ OPTIONAL / ELECTIVE COURSES
               <span style="font-weight:400; color:#888;">
                 (Check the ones you are taking)
               </span>
             </div>`;

    const groups = groupBy(optionalCourses, c => c.optionGroup || "other");

    Object.keys(groups).forEach(g => {
      html += `<div class="option-sub-header">${GROUP_LABELS[g] || g}</div>`;
      groups[g].forEach((course, idx) => {
        html += buildCourseRow(course, `opt_${g}_${idx}`, false);
      });
    });
  }

  html += `</div>
    <button class="calc-btn"   onclick="calculateGPA()">🎯 Calculate Term GPA</button>
    <button class="reset-btn"  onclick="resetMarks()">🔄 Reset All Marks</button>`;

  document.getElementById("coursesSection").innerHTML = html;
}

function buildCourseRow(course, id, included) {
  const isOptional = course.status === "Optional";
  const typeIcon   = course.type === "Theory" ? "📘"
                   : course.type === "Lab"    ? "🔬"
                   : "📁";

  return `
    <div class="course-row ${isOptional ? "optional-row" : ""} ${!included ? "disabled-row" : ""}"
         id="row_${id}">

      <div class="course-info">
        <div class="course-code">${course.code}</div>
        <div class="course-name">${course.name}</div>
        <div class="course-meta">${typeIcon} ${course.type}</div>
      </div>

      <div class="credit-badge">${course.credit} Cr</div>

      ${isOptional ? `<div class="optional-badge">Optional</div>` : ""}

      ${isOptional ? `
        <div class="include-toggle">
          <input type="checkbox"
                 id="chk_${id}"
                 onchange="toggleRow('${id}')"
                 ${included ? "checked" : ""}>
          <label for="chk_${id}">Include</label>
        </div>` : ""}

      <div class="grade-input-group">
        <input
          type="number"
          class="marks-input"
          id="marks_${id}"
          placeholder="Marks"
          min="0"
          max="100"
          data-credit="${course.credit}"
          oninput="onMarksInput('${id}')"
          ${isOptional && !included ? "disabled" : ""}
        />
        <div class="grade-display grade-none" id="grade_${id}">--</div>
        <div class="gpa-display"              id="gpa_${id}">-</div>
      </div>

    </div>`;
}

function onMarksInput(id) {
  const input = document.getElementById(`marks_${id}`);
  const { grade, gpa, cls } = getGrade(input.value);

  const gradeEl = document.getElementById(`grade_${id}`);
  gradeEl.className   = `grade-display ${cls}`;
  gradeEl.textContent = grade;

  document.getElementById(`gpa_${id}`).textContent =
    gpa !== null ? gpa.toFixed(2) : "-";
}

function toggleRow(id) {
  const chk   = document.getElementById(`chk_${id}`);
  const input = document.getElementById(`marks_${id}`);
  const row   = document.getElementById(`row_${id}`);

  if (chk.checked) {
    input.disabled = false;
    row.classList.remove("disabled-row");
  } else {
    input.disabled    = true;
    input.value       = "";
    row.classList.add("disabled-row");
    const gradeEl = document.getElementById(`grade_${id}`);
    gradeEl.className   = "grade-display grade-none";
    gradeEl.textContent = "--";
    document.getElementById(`gpa_${id}`).textContent = "-";
  }
}

function calculateGPA() {
  const allInputs = document.querySelectorAll(".marks-input:not(:disabled)");

  let totalPoints   = 0;
  let totalCredits  = 0;
  let earnedCredits = 0;
  let coursesEntered = 0;
  let hasAnyMark    = false;

  allInputs.forEach(input => {
    const marks  = input.value.trim();
    const credit = parseFloat(input.dataset.credit);

    if (marks !== "" && !isNaN(parseFloat(marks))) {
      const { gpa } = getGrade(marks);

      if (gpa !== null) {
        hasAnyMark = true;
        coursesEntered++;
        totalCredits  += credit;
        totalPoints   += gpa * credit;
        if (gpa >= 2.00) earnedCredits += credit;
      }
    }
  });

  const cgpa = totalCredits > 0 ? (totalPoints / totalCredits) : 0;
  const { text: statusText, cls: statusCls } = getStatusInfo(cgpa, hasAnyMark);

  document.getElementById("cgpaVal").textContent         = cgpa.toFixed(2);
  document.getElementById("totalCreditsVal").textContent  = totalCredits.toFixed(2);
  document.getElementById("earnedCreditsVal").textContent = earnedCredits.toFixed(2);
  document.getElementById("gradePointsVal").textContent   = totalPoints.toFixed(2);
  document.getElementById("coursesEnteredVal").textContent= coursesEntered;

  const badge       = document.getElementById("statusBadge");
  badge.className   = `status-badge ${statusCls}`;
  badge.textContent = statusText;

  document.getElementById("resultSection").style.display = "block";
  document.getElementById("resultSection").scrollIntoView({ behavior: "smooth" });
}

function resetMarks() {
  document.querySelectorAll(".marks-input").forEach(input => {
    input.value = "";
  });

  document.querySelectorAll(".grade-display").forEach(el => {
    el.className   = "grade-display grade-none";
    el.textContent = "--";
  });

  document.querySelectorAll(".gpa-display").forEach(el => {
    el.textContent = "-";
  });

  hideResult();
}

function showEmptyState(message) {
  document.getElementById("coursesSection").innerHTML = `
    <div class="empty-state">
      <div class="icon">📋</div>
      <p>${message}</p>
    </div>`;
}

function hideResult() {
  document.getElementById("resultSection").style.display = "none";
}

function groupBy(arr, keyFn) {
  return arr.reduce((result, item) => {
    const key = keyFn(item);
    if (!result[key]) result[key] = [];
    result[key].push(item);
    return result;
  }, {});
}