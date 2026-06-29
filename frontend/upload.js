const form = document.getElementById('uploadForm');

console.log(form);

form.addEventListener('submit', async (e) => {

  e.preventDefault();

  console.log("submit triggered");

  const fileInput = document.getElementById('resumeInput');

  if (!fileInput.files[0]) {
    alert('Please select a PDF.');
    return;
  }

  const formData = new FormData();
  formData.append('resume', fileInput.files[0]);

  try {

    const response = await fetch(
      'http://localhost:5000/api/resume',
      {
        method: 'POST',
        body: formData
      }
    );

    const data = await response.json();

    console.log(data);

    const feedbackLink =
  `http://localhost:5000/feedback.html?id=${data.publicId}`;

   const dashboardLink =
  `http://localhost:5000/dashboard.html?id=${data.publicId}`;

    const resultDiv =
      document.getElementById('result');

    resultDiv.classList.remove('hidden');
    console.log(resultDiv);

    resultDiv.innerHTML = `
      <h3>Links Generated 🎉</h3>

      <p>Feedback Link:</p>
      <a href="${feedbackLink}" target="_blank">
        ${feedbackLink}
      </a>

      <br><br>

      <p>Dashboard Link:</p>
      <a href="${dashboardLink}" target="_blank">
        ${dashboardLink}
      </a>
    `;

  } catch (err) {

    console.error(err);
    alert('Upload failed');

  }

});