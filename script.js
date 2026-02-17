// Select the file input and preview div
const imageUpload = document.getElementById('imageUpload');
const preview = document.getElementById('preview');

// Listen for file selection
imageUpload.addEventListener('change', function() {
  const file = this.files[0]; // Get the first selected file

  if (file) {
    const reader = new FileReader();

    reader.addEventListener('load', function() {
      // Create an image element
      const img = document.createElement('img');
      img.src = reader.result;
      img.style.maxWidth = '300px';
      img.style.marginTop = '10px';

      // Clear previous preview and show new one
      preview.innerHTML = '';
      preview.appendChild(img);
    });

    reader.readAsDataURL(file); // Convert file to base64 string
  }
});// Select elements
const imageUpload = document.getElementById('imageUpload');
const preview = document.getElementById('preview');
const result = document.getElementById('result');

// Listen for file selection
imageUpload.addEventListener('change', function() {
  const file = this.files[0];

  if (file) {
    const reader = new FileReader();

    reader.addEventListener('load', function() {
      // Show image preview
      const img = document.createElement('img');
      img.src = reader.result;
      img.style.maxWidth = '300px';
      img.style.marginTop = '10px';

      preview.innerHTML = '';
      preview.appendChild(img);

      // Simulate AI classification
      simulateAIResult(file.name);
    });

    reader.readAsDataURL(file);
  }
});

// Fake AI classification function
function simulateAIResult(filename) {
  // Example simulated results
  const diseases = [
    "Possible Tomato Blight detected",
    "Leaf Spot symptoms identified",
    "Healthy crop – no disease detected",
    "Signs of Powdery Mildew found"
  ];

  // Randomly pick one
  const randomResult = diseases[Math.floor(Math.random() * diseases.length)];

  // Show result
  result.innerHTML = `<p><strong>AI Analysis:</strong> ${randomResult}</p>`;
}