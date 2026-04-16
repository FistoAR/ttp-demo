const modelviewer = document.getElementById('preview_model');

const model_text = document.getElementById('model_info');

function selectFunction(){
    alert('select tool');
 
  }

function moveFunction(){
    alert('move tool');
  
}


var model_view = document.getElementById('preview_model');
var zoomValueElement = document.getElementById('zoom_value');

function updateZoomValue(currentFieldOfView) {
    // Calculate the zoom percentage based on the initial value of 50 degrees as 100%
    var initialFieldOfView = 50;
    var zoomPercentage = ((initialFieldOfView - currentFieldOfView) / 10) * 10;

    // Update the 'zoom_value' div
    var zoomValue = 100 + zoomPercentage;
    zoomValueElement.innerHTML = zoomValue + '%';
}

function zoominFunction() {
    var currentFieldOfView = parseInt(model_view.getAttribute('min-field-of-view')) || 50;

    // Decrease the field of view by 10 degrees, with a minimum of 30 degrees
    currentFieldOfView = Math.max(currentFieldOfView - 10, 30);

    model_view.setAttribute('min-field-of-view', currentFieldOfView + 'deg');

    // Update the zoom value display
    updateZoomValue(currentFieldOfView);
}

function zoomoutFunction() {
    var currentFieldOfView = parseInt(model_view.getAttribute('min-field-of-view')) || 50;

    // Increase the field of view by 10 degrees, with a maximum of 70 degrees
    currentFieldOfView = Math.min(currentFieldOfView + 10, 70);

    model_view.setAttribute('min-field-of-view', currentFieldOfView + 'deg');

    // Update the zoom value display
    updateZoomValue(currentFieldOfView);
}

// Code For Taking Models screen shot
// function screenshotFunction(imagesrc) {
//   const modelViewer = document.getElementById('preview_model');

//   if (!modelViewer) {
//       console.error("ModelViewer element not found");
//       return;
//   }

//   // Create an Image element for the second image
//   const secondImage = new Image();
//   secondImage.src = secondImageUrl;

//   // Create an Image element for the modelViewer screenshot
//   const img = new Image();
//   img.src = modelViewer.toDataURL();

//   // After both images have loaded, create a canvas and draw the images
//   Promise.all([
//       new Promise(resolve => {
//           secondImage.onload = resolve;
//       }),
//       new Promise(resolve => {
//           img.onload = resolve;
//       })
//   ]).then(() => {
//       const canvas = document.createElement("canvas");
//       const context = canvas.getContext('2d');

//       // Set canvas dimensions to match the second image
//       canvas.width = secondImage.width;
//       canvas.height = secondImage.height;

//       // Draw the second image as the background
//       context.drawImage(secondImage, 0, 0);

//       // Calculate dimensions and positioning for the modelViewer image
//       const aspectRatioModelViewer = modelViewer.clientWidth / modelViewer.clientHeight;

//       // Increase the size factor to make the modelViewer appear larger
//       const sizeFactor = 1; // Adjust as needed

//       let modelViewerWidth = modelViewer.clientWidth * sizeFactor;
//       let modelViewerHeight = modelViewer.clientHeight * sizeFactor;

//       let modelViewerX = (canvas.width - modelViewerWidth) / 2;
//       let modelViewerY = (canvas.height - modelViewerHeight) / 2;

//       // Draw the modelViewer image centered on top with increased size
//       context.drawImage(img, modelViewerX, modelViewerY, modelViewerWidth, modelViewerHeight);

//       // Add watermark
//       context.font = '20px Arial';
//       context.fillStyle = 'rgba(255, 255, 255, 0.5)';
//       // context.fillText('Your Watermark Here', 10, 30);

//       // Convert the canvas to a data URL
//       const url = canvas.toDataURL();

//       // Create a link element to trigger the download
//       const a = document.createElement("a");
//       a.href = url;
//       a.download = "Model_image_with_watermark_and_background.png";

//       // Simulate a click on the link to trigger the download
//       a.click();

//       // Clean up
//       URL.revokeObjectURL(url);
//   });
// }


// function screenshotFunction(imagesrc) {
//   const modelViewer = document.getElementById('preview_model');

//   if (!modelViewer) {
//       console.error("ModelViewer element not found");
//       return;
//   }

//   // Create an Image element for the second image
//   const secondImage = new Image();
//   secondImage.src = imagesrc; // Assuming imagesrc is defined somewhere

//   // Create an Image element for the modelViewer screenshot
//   const img = new Image();
//   img.crossOrigin = "Anonymous"; // Handle CORS if applicable
//   img.src = modelViewer.toDataURL();

//   // After both images have loaded, create a canvas and draw the images
//   Promise.allSettled([
//       new Promise((resolve, reject) => {
//           secondImage.onload = resolve;
//           secondImage.onerror = reject; // Handle loading errors
//       }),
//       new Promise((resolve, reject) => {
//           img.onload = resolve;
//           img.onerror = reject; // Handle loading errors
//       })
//   ]).then((results) => {
//       const successResults = results.filter(result => result.status === 'fulfilled');
//       if (successResults.length < 2) {
//           console.error("Failed to load one or more images.");
//           return;
//       }

//       const canvas = document.createElement("canvas");
//       const context = canvas.getContext('2d');

//       // Fallback if canvas or context creation fails
//       if (!canvas || !context) {
//           console.error("Failed to create canvas or context.");
//           return;
//       }

//       // Set canvas dimensions to match the larger of the two images
//       canvas.width = 2000;
//       canvas.height = 2050;

//       // Draw the second image as the background
//       context.drawImage(secondImage, 0, 0, canvas.width, canvas.height);

//       // Calculate dimensions and positioning for the modelViewer image
//       const aspectRatioModelViewer = modelViewer.clientWidth / modelViewer.clientHeight;

//       // Increase the size factor to make the modelViewer appear larger
//       const sizeFactor = 1; // Adjust as needed

//       let modelViewerWidth = 2000;
//       let modelViewerHeight = 2000;

//       let modelViewerX = (canvas.width - modelViewerWidth) / 2;
//       let modelViewerY = (canvas.height - modelViewerHeight) / 2;

//       // Draw the modelViewer image centered on top with increased size
//       context.drawImage(img, modelViewerX, modelViewerY, modelViewerWidth, modelViewerHeight);

//       // Add watermark
//       context.font = '20px Arial';
//       context.fillStyle = 'rgba(255, 255, 255, 0.5)';
//       context.fillText('Your Watermark Here', canvas.width - 200, canvas.height - 20); // Adjust position for clarity

//       // Convert the canvas to a data URL
//       const url = canvas.toDataURL();

//       // Create a link element to trigger the download
//       const a = document.createElement("a");
//       a.href = url;
//       a.download = "Model_image_with_watermark_and_background.png";

//       // Simulate a click on the link to trigger the download
//       a.click();

//       // Clean up
//       URL.revokeObjectURL(url);
//   }).catch(error => {
//       console.error("An error occurred:", error);
//   });
// }
function screenshotFunction(secondImageUrl) {
  const modelViewer = document.getElementById('preview_model');

  if (!modelViewer) {
    console.error("ModelViewer element not found");
    return;
  }

  // Increase the size of the modelViewer for better clarity
  const enlargedWidth = 2300; // Adjust as needed
  const enlargedHeight = 2950; // Adjust as needed

  // Save the original size
  const originalWidth = modelViewer.clientWidth;
  const originalHeight = modelViewer.clientHeight;

  // Set the enlarged size
  modelViewer.style.width = enlargedWidth + "px";
  modelViewer.style.height = enlargedHeight + "px";

  // Create a link element to trigger the download
  const a = document.createElement("a");

  // After a short delay to allow the modelViewer to render at the new size
  setTimeout(() => {
    // Capture the modelViewer screenshot
    const screenshot = new Image();
    screenshot.src = modelViewer.toDataURL();

    // Create an Image element for the background image
    const backgroundImage = new Image();
    backgroundImage.crossOrigin = 'anonymous'; // Set crossOrigin if images are from different origins
    backgroundImage.src = secondImageUrl;

    // After both images have loaded
    Promise.all([
      new Promise(resolve => {
        screenshot.onload = resolve;
      }),
      new Promise(resolve => {
        backgroundImage.onload = resolve;
      })
    ]).then(() => {
      const canvas = document.createElement("canvas");
      const context = canvas.getContext('2d');

      // Set canvas dimensions to match the larger of the two images
      canvas.width = Math.max(enlargedWidth, backgroundImage.width);
      canvas.height = Math.max(enlargedHeight, backgroundImage.height);

      // Draw the background image as the base
      context.drawImage(backgroundImage, 0, 0, canvas.width, canvas.height);

      // Calculate dimensions and positioning for the modelViewer image
      const aspectRatioModelViewer = modelViewer.clientWidth / modelViewer.clientHeight;
      const sizeFactor = 1.6; // Adjust as needed

      let modelViewerWidth = modelViewer.clientWidth * sizeFactor;
      let modelViewerHeight = modelViewer.clientHeight * sizeFactor;

      let modelViewerX = (canvas.width - modelViewerWidth) / 2;
      let modelViewerY = (canvas.height - modelViewerHeight) / 2;

      // Draw the modelViewer screenshot centered on top with increased size
      context.drawImage(screenshot, modelViewerX, modelViewerY, modelViewerWidth, modelViewerHeight);

      // Set the download link properties
      a.href = canvas.toDataURL();
      a.download = "ModelViewerWithOverlay.png";

      // Simulate a click on the link to trigger the download
      a.click();

      // Revert to the original size
      modelViewer.style.width = originalWidth + "px";
      modelViewer.style.height = originalHeight + "px";

      // Clean up
      URL.revokeObjectURL(a.href);
    });
  }, 100); // Adjust the delay as needed
}


// Usage example:
// Assuming you have the URL of the second image
const secondImageUrl = "./transparent3.png";
                                                                                                    

AColorPicker.from('.picker')
.on('change', (picker, color) => {
  document.body.style.background = color
})
.on('coloradd', (picker, color) => {
//   color added: color
//   modified palette: picker.palette
})
.on('colorremove', (picker, color) => {
//   color removed: color
//   modified palette: picker.palette
});

document.addEventListener("DOMContentLoaded", function(){
    document.body.style.background = "#ccc";
    const modelviewer = document.getElementById('preview_model');
});





document.querySelector('.edit-color-container .white-material').addEventListener('click', () => {
  // Get the ModelViewer element
  const modelViewerColor = document.querySelector('#preview_model');

  // Check if the model has at least two materials
  if (modelViewerColor.model.materials.length >= 2) {
   



    // Specify the material name you want to change
    const targetMaterialName = 'Top';

    // Find the material by name
    const targetMaterial = modelViewerColor.model.materials.find(material => material.name === targetMaterialName);

    if (targetMaterial) {
  
      targetMaterial.pbrMetallicRoughness.baseColorTexture.setTexture(null);
      targetMaterial.setAlphaMode('OPAQUE');
      targetMaterial.pbrMetallicRoughness.setBaseColorFactor([1, 1, 1, 1]); // White color
      targetMaterial.pbrMetallicRoughness.setRoughnessFactor(0.5); // Adjust roughness value
      targetMaterial.pbrMetallicRoughness.setMetallicFactor(0.2);

    } else {
      console.error(`Material with name '${targetMaterialName}' not found.`);
    }

    const materialTexture2 = 'TopTexture';

    const textureMaterial2  = modelViewerColor.model.materials.find(material => material.name === materialTexture2);

    if (textureMaterial2.pbrMetallicRoughness.baseColorTexture.texture) {

    }
    else{
        if (textureMaterial2){
        textureMaterial2.pbrMetallicRoughness.baseColorTexture.setTexture(null);
        textureMaterial2.setAlphaMode('OPAQUE');
        textureMaterial2.pbrMetallicRoughness.setBaseColorFactor([1, 1, 1, 1]); 
        textureMaterial2.pbrMetallicRoughness.setBaseColorFactor('#fff'); 
        textureMaterial2.pbrMetallicRoughness.setRoughnessFactor(0.5); // Adjust roughness value
        textureMaterial2.pbrMetallicRoughness.setMetallicFactor(0.2);
    
    }
    }

  }
});

document.querySelector('.edit-color-container .transparent-material').addEventListener('click', () => {
  // Get the ModelViewer element
  const modelViewerColor = document.querySelector('#preview_model');

  // Check if the model has at least two materials
  if (modelViewerColor.model.materials.length >= 2) {

   

    // Specify the material name you want to change
    const targetMaterialName = 'Top';

    // Find the material by name
    const targetMaterial = modelViewerColor.model.materials.find(material => material.name === targetMaterialName);

    if (targetMaterial) {
      // Change the base color to a new value
      targetMaterial.pbrMetallicRoughness.baseColorTexture.setTexture(null);
      targetMaterial.pbrMetallicRoughness.setBaseColorFactor([ 1, 1, 1,0.5]);
      targetMaterial.setAlphaMode('BLEND');
      targetMaterial.setAlphaCutoff(0.01);

     
    } else {
      console.error(`Material with name '${targetMaterialName}' not found.`);
    }

    const materialTexture2 = 'TopTexture';

    const textureMaterial2  = modelViewerColor.model.materials.find(material => material.name === materialTexture2);

    if (textureMaterial2.pbrMetallicRoughness.baseColorTexture.texture) {

    }
    else{
        if (textureMaterial2){
        textureMaterial2.pbrMetallicRoughness.baseColorTexture.setTexture(null);
        textureMaterial2.setAlphaMode('BLEND');
        textureMaterial2.pbrMetallicRoughness.setBaseColorFactor([1, 1, 1, 0.5]); 
        textureMaterial2.pbrMetallicRoughness.setRoughnessFactor(0.5); // Adjust roughness value
        textureMaterial2.pbrMetallicRoughness.setMetallicFactor(0.2);
    
    }
    }
  }
});



//************************************************************ */ Bottom Materials Tri Color Change ****************************************************







// Bottom Materials

document.querySelector('.edit-color-container2 .white-material').addEventListener('click', () => {

   const modelViewerColor = document.querySelector('#preview_model');

   // Specify the material name you want to change
  
  if (modelViewerColor.model.materials.length >= 2) {


    const materialTexture4 = 'Bottom1';

    const textureMaterial4  = modelViewerColor.model.materials.find(material => material.name === materialTexture4);

    const materialTexture3 = 'Bottom';

    const textureMaterial3  = modelViewerColor.model.materials.find(material => material.name === materialTexture3);

    const materialTexture2 = 'Texture';

    const textureMaterial2  = modelViewerColor.model.materials.find(material => material.name === materialTexture2);


    switch (true) {
      case !!textureMaterial4: 
        bottom1();
    
      case !!textureMaterial3: 
        bottom();
    
      case !!textureMaterial2: 
        texture();
        break;
      default:
        
        break;
    }

    function bottom1(){
      if (textureMaterial4.pbrMetallicRoughness.baseColorTexture.texture) {

      }
      else{
          if (textureMaterial4){
          textureMaterial4.pbrMetallicRoughness.baseColorTexture.setTexture(null);
          textureMaterial4.setAlphaMode('OPAQUE');
          textureMaterial4.pbrMetallicRoughness.setBaseColorFactor([1, 1, 1, 1]); 
          textureMaterial4.pbrMetallicRoughness.setBaseColorFactor('#fff'); 
          textureMaterial4.pbrMetallicRoughness.setRoughnessFactor(0.5); // Adjust roughness value
          textureMaterial4.pbrMetallicRoughness.setMetallicFactor(0.2);
      
      }
      }
    }

    
    function bottom(){
      
  
      if (textureMaterial3.pbrMetallicRoughness.baseColorTexture.texture) {
  
      }
      else{
          if (textureMaterial3){
          textureMaterial3.pbrMetallicRoughness.baseColorTexture.setTexture(null);
          textureMaterial3.setAlphaMode('OPAQUE');
          textureMaterial3.pbrMetallicRoughness.setBaseColorFactor([1, 1, 1, 1]); 
          textureMaterial3.pbrMetallicRoughness.setBaseColorFactor('#fff'); 
          textureMaterial3.pbrMetallicRoughness.setRoughnessFactor(0.5); // Adjust roughness value
          textureMaterial3.pbrMetallicRoughness.setMetallicFactor(0.2);
      
      }
      }
    }


    function texture(){
      if (textureMaterial2.pbrMetallicRoughness.baseColorTexture.texture) {

      }
      else{
          if (textureMaterial2){
          textureMaterial2.pbrMetallicRoughness.baseColorTexture.setTexture(null);
          textureMaterial2.setAlphaMode('OPAQUE');
          textureMaterial2.pbrMetallicRoughness.setBaseColorFactor([1, 1, 1, 1]); 
          textureMaterial2.pbrMetallicRoughness.setBaseColorFactor('#fff'); 
          textureMaterial2.pbrMetallicRoughness.setRoughnessFactor(0.5); // Adjust roughness value
          textureMaterial2.pbrMetallicRoughness.setMetallicFactor(0.2);
      
      }
      }
    }

  

}
});


document.querySelector('.edit-color-container2 .black-material').addEventListener('click', () => {

   const modelViewerColor = document.querySelector('#preview_model');

   // Specify the material name you want to change
  
  if (modelViewerColor.model.materials.length >= 2) {


    const materialTexture4 = 'Bottom1';

    const textureMaterial4  = modelViewerColor.model.materials.find(material => material.name === materialTexture4);

    const materialTexture3 = 'Bottom';

    const textureMaterial3  = modelViewerColor.model.materials.find(material => material.name === materialTexture3);

    const materialTexture2 = 'Texture';

    const textureMaterial2  = modelViewerColor.model.materials.find(material => material.name === materialTexture2);


    switch (true) {
      case !!textureMaterial4: 
        bottom1();
    
      case !!textureMaterial3: 
        bottom();
    
      case !!textureMaterial2: 
        texture();
        break;
      default:
        
        break;
    }

    function bottom1(){
      if (textureMaterial4.pbrMetallicRoughness.baseColorTexture.texture) {

      }
      else{
          if (textureMaterial4){
          textureMaterial4.pbrMetallicRoughness.baseColorTexture.setTexture(null);
          textureMaterial4.setAlphaMode('OPAQUE');
          textureMaterial4.pbrMetallicRoughness.setBaseColorFactor([1, 1, 1, 1]); 
          textureMaterial4.pbrMetallicRoughness.setBaseColorFactor('#000'); 
          textureMaterial4.pbrMetallicRoughness.setRoughnessFactor(0.5); // Adjust roughness value
          textureMaterial4.pbrMetallicRoughness.setMetallicFactor(0.2);
      
      }
      }
    }

    
    function bottom(){
      
  
      if (textureMaterial3.pbrMetallicRoughness.baseColorTexture.texture) {
  
      }
      else{
          if (textureMaterial3){
          textureMaterial3.pbrMetallicRoughness.baseColorTexture.setTexture(null);
          textureMaterial3.setAlphaMode('OPAQUE');
          textureMaterial3.pbrMetallicRoughness.setBaseColorFactor([1, 1, 1, 1]); 
          textureMaterial3.pbrMetallicRoughness.setBaseColorFactor('#000'); 
          textureMaterial3.pbrMetallicRoughness.setRoughnessFactor(0.5); // Adjust roughness value
          textureMaterial3.pbrMetallicRoughness.setMetallicFactor(0.2);
      
      }
      }
    }


    function texture(){
      if (textureMaterial2.pbrMetallicRoughness.baseColorTexture.texture) {

      }
      else{
          if (textureMaterial2){
          textureMaterial2.pbrMetallicRoughness.baseColorTexture.setTexture(null);
          textureMaterial2.setAlphaMode('OPAQUE');
          textureMaterial2.pbrMetallicRoughness.setBaseColorFactor([1, 1, 1, 1]); 
          textureMaterial2.pbrMetallicRoughness.setBaseColorFactor('#000'); 
          textureMaterial2.pbrMetallicRoughness.setRoughnessFactor(0.5); // Adjust roughness value
          textureMaterial2.pbrMetallicRoughness.setMetallicFactor(0.2);
      
      }
      }
    }

  

}
});



document.querySelector('.edit-color-container2 .transparent-material').addEventListener('click', () => {

  const modelViewerColor = document.querySelector('#preview_model');

  // Specify the material name you want to change
 
 if (modelViewerColor.model.materials.length >= 2) {


   const materialTexture4 = 'Bottom1';

   const textureMaterial4  = modelViewerColor.model.materials.find(material => material.name === materialTexture4);

   const materialTexture3 = 'Bottom';

   const textureMaterial3  = modelViewerColor.model.materials.find(material => material.name === materialTexture3);

   const materialTexture2 = 'Texture';

   const textureMaterial2  = modelViewerColor.model.materials.find(material => material.name === materialTexture2);


   switch (true) {
     case !!textureMaterial4: 
       bottom1();
   
     case !!textureMaterial3: 
       bottom();
   
     case !!textureMaterial2: 
       texture();
       break;
     default:
       
       break;
   }

   function bottom1(){
     if (textureMaterial4.pbrMetallicRoughness.baseColorTexture.texture) {

     }
     else{
         if (textureMaterial4){
         textureMaterial4.pbrMetallicRoughness.baseColorTexture.setTexture(null);
         textureMaterial4.setAlphaMode('BLEND');
         textureMaterial4.pbrMetallicRoughness.setBaseColorFactor('#fff'); 
         textureMaterial4.pbrMetallicRoughness.setBaseColorFactor([1, 1, 1, 0.5]); 
         textureMaterial4.pbrMetallicRoughness.setRoughnessFactor(0.5); // Adjust roughness value
         textureMaterial4.pbrMetallicRoughness.setMetallicFactor(0.2);
     
     }
     }
   }

   
   function bottom(){
     
 
     if (textureMaterial3.pbrMetallicRoughness.baseColorTexture.texture) {
 
     }
     else{
         if (textureMaterial3){
         textureMaterial3.pbrMetallicRoughness.baseColorTexture.setTexture(null);
         textureMaterial3.setAlphaMode('BLEND');
         textureMaterial3.pbrMetallicRoughness.setBaseColorFactor('#fff'); 
         textureMaterial3.pbrMetallicRoughness.setBaseColorFactor([1, 1, 1, 0.5]); 
         textureMaterial3.pbrMetallicRoughness.setRoughnessFactor(0.5); // Adjust roughness value
         textureMaterial3.pbrMetallicRoughness.setMetallicFactor(0.2);
     
     }
     }
   }


   function texture(){
     if (textureMaterial2.pbrMetallicRoughness.baseColorTexture.texture) {

     }
     else{
         if (textureMaterial2){
         textureMaterial2.pbrMetallicRoughness.baseColorTexture.setTexture(null);
         textureMaterial2.setAlphaMode('BLEND');
         textureMaterial2.pbrMetallicRoughness.setBaseColorFactor('#fff'); 
         textureMaterial2.pbrMetallicRoughness.setBaseColorFactor([1, 1, 1, 0.5]); 
         textureMaterial2.pbrMetallicRoughness.setRoughnessFactor(0.5); // Adjust roughness value
         textureMaterial2.pbrMetallicRoughness.setMetallicFactor(0.2);
     
     }
     }
   }

 

}
});

// Code For Logo

document.getElementById("logoInput").addEventListener("change", async function () {
  const file = this.files[0];
  const viewer = document.getElementById("preview_model");

  if (!file) return;

  const resizedImageSrc = await resizeImage(file);
  const texture = await viewer.createTexture(resizedImageSrc);
  if (viewer.model.materials.length >= 2) {
    // Specify the material name you want to change
    const targetMaterialName = 'Logo';
    
    // Find the material by name
    const targetMaterial = viewer.model.materials.find(material => material.name === targetMaterialName);
    
    if (targetMaterial) {
      
      // viewer.model.materials[2].pbrMetallicRoughness.baseColorTexture.setTexture(texture);
      targetMaterial.pbrMetallicRoughness.baseColorTexture.setTexture(texture);
    } else {
      console.error(`Material with name '${targetMaterialName}' not found.`);
    }
  }
});

async function resizeImage(file) {
  return new Promise((resolve) => {
      const reader = new FileReader();
      reader.onload = function (e) {
          const img = new Image();
          img.src = e.target.result;

          img.onload = function () {
              const canvas = document.createElement("canvas");
              const targetWidth = 1024;
              const padding = 250;

              // Calculate new dimensions with padding
              const newWidth = targetWidth + 2 * padding;
              const aspectRatio = img.width / img.height;
              const newHeight = (targetWidth / aspectRatio) + 2 * padding;

              canvas.width = newWidth;
              canvas.height = newHeight;
              const context = canvas.getContext("2d");

              // Draw the image with padding and transparent background
              context.fillStyle = "rgba(0, 0, 0, 0)"; // Transparent background
              context.clearRect(0, 0, newWidth, newHeight);

              const xOffset = padding;
              const yOffset = padding;
              context.drawImage(img, xOffset, yOffset, targetWidth, targetWidth / aspectRatio);

              const resizedImageSrc = canvas.toDataURL("image/png");
              resolve(resizedImageSrc);
          };
      };
      reader.readAsDataURL(file);
  });
}

  document.addEventListener("DOMContentLoaded", function(){
    const logoInput = document.getElementById('logoInput');
    const logoFetch = document.getElementById('logoFetch');
    
    logoFetch.addEventListener('click', (e) => {
      const get_current = modelviewer.src;
    switch(true){
        case get_current.endsWith('glb_files/120 ml round_t.glb'):
            modelviewer.src = './glb_files/logo_120 ml round.glb';
            break;
        case get_current.endsWith('glb_files/250 ml round_t.glb'):
            modelviewer.src = './glb_files/logo_250 ml round.glb';
            break;
        case get_current.endsWith('glb_files/250ml glass round_t.glb'):
            modelviewer.src = './glb_files/logo_250ml glass round.glb';
            break;
        case get_current.endsWith('glb_files/300ml_round_t.glb'):
            modelviewer.src = './glb_files/logo_300 ml round.glb';
            break;
        case get_current.endsWith('glb_files/500gms&450ml container_t.glb'):
            modelviewer.src = './glb_files/logo_500gms450ml container.glb';
            break;
        case get_current.endsWith('glb_files/500ml container_t.glb'):
            modelviewer.src = './glb_files/logo_500ml container.glb';
            break;
        case get_current.endsWith('glb_files/500ml round container_t.glb'):
            modelviewer.src = './glb_files/logo_500ml round container.glb';
            break;
        case get_current.endsWith('glb_files/750ml round container_t.glb'):
            modelviewer.src = './glb_files/logo_750ml round container.glb';
            break;
        case get_current.endsWith('glb_files/500ml rectangular_t.glb'):
            modelviewer.src = './glb_files/logo_500ml rectangular container .glb';
            break;
        case get_current.endsWith('glb_files/650ml rectangular_t.glb'):
            modelviewer.src = './glb_files/logo_650ml rectangular container .glb';
            break;
        case get_current.endsWith('glb_files/750ml rectangular_t.glb'):
            modelviewer.src = './glb_files/logo_750ml rectangular container .glb';
            break;
        case get_current.endsWith('glb_files/250gms sweet_t.glb'):
            modelviewer.src = './glb_files/logo_250 gms sweet.glb';
            break;
        case get_current.endsWith('glb_files/texture_250_gms_te_sb.glb'):
            modelviewer.src = './glb_files/logo_250_gms_te_sb.glb';
            break;
        case get_current.endsWith('glb_files/texture_500_gms_te_sb.glb'):
            modelviewer.src = './glb_files/logo_500_gms_te_sb.glb';
            break;
        case get_current.endsWith('glb_files/500gms sweet_t.glb'):
            modelviewer.src = './glb_files/logo_500gms sweet box .glb';
            break;
        case get_current.endsWith('glb_files/1000gms sweet_t.glb'):
            modelviewer.src = './glb_files/logo_1000gms sweet box .glb';
            break;
        case get_current.endsWith('glb_files/1000mlcontainer_t.glb'):
            modelviewer.src = './glb_files/logo_1000 ml round.glb';
            break;
    }
      e.preventDefault();
      if (logoInput) {
        console.log('Logo Fetch Clicked');
        logoInput.click();
      } else {
        console.log('Error: logoInput not found');
      }
    });

});

    function uploadlogo(){
      const logoInput = document.getElementById('logoInput');
    const logoFetch = document.getElementById('logoFetch');
    
    logoFetch.addEventListener('click', (e) => {
      e.preventDefault();
      if (logoInput) {
        console.log('Logo Fetch Clicked');
        logoInput.click();
      } else {
        console.log('Error: logoInput not found');
      }
    });
    }
    
    logoInput.addEventListener('change', () => {
      console.log('Logo Input Changed');
      const fileInput = this;
     
      if (logoInput && logoInput.files) {
        console.log(logoInput.files);
      } else {
        console.log('Error: No files selected or logoInput not found');
      }
    });
  

  // Neutral Lighting

  (() => {
    const modelViewer = document.querySelector('#preview_model');
    const checkbox = document.querySelector('#neutral_light');
    
    checkbox.addEventListener('change',() => {
      modelViewer.environmentImage = checkbox.checked ? '' : 'legacy';
    });
  })();


  // Code for Exporting Model:

  async function exportGLB(){
    const modelViewer = document.getElementById("preview_model");
    const glTF = await modelViewer.exportScene();
    const file = new File([glTF], "export.glb");
    const link = document.createElement("a");
    link.download =file.name;
    link.href = URL.createObjectURL(file);
    link.click();
  }

  function mytest(){
    alert('working');
    console.log('working');
  }

  
function showTool(tool) {
  // Hide all tool contents
  var toolContents = document.querySelectorAll('.tool-content');
  toolContents.forEach(function (content) {
      content.classList.remove('active');
  });

  // Show the selected tool content
  var selectedToolContent = document.getElementById(tool + '-content');

  if (selectedToolContent) {
      selectedToolContent.classList.add('active');
  }
  // if (tool === 'tool2') {
  //     selectedToolContent.classList.remove('active');
  //     alert('edit option available only for models in the left panel');

  // }
}



function openGLB(element){
  const modal_text = document.getElementById('model_info');
  modal_text.style.display = 'unset';
  const ChangeModel = document.getElementById('preview_model');
  var linkBtn = document.getElementById('TextureNav');
  switch(element){
    case 'round120_ml':
      ChangeModel.src = './glb_files/logo_120 ml round.glb';
      modelImg1('./images/120ml_round_terra_1.webp', './images/texture_image/Halwa.webp');
      modelImg2('./images/120ml_round_terra_2.webp', './images/texture_image/TerraPack.webp');
      modelImg3('./images/120ml_round_terra_3.webp', './images/texture_image/250AnandhasTransparent.webp'); 
      image1.parentElement.parentElement.style.display = 'unset';
      image2.parentElement.parentElement.style.display = 'unset';
      image3.parentElement.parentElement.style.display = 'unset';
      document.getElementById('texturesContainer').style.display = 'unset';
      model_text.innerHTML = '120ml Round Container';
      uploadPlain.innerHTML = '* Design Size: 10067px x 1867px (W x H)';
      break;

    case 'round250_ml':
      ChangeModel.src = './glb_files/logo_250 ml round.glb';
      modelImg1('./images/250MLHalwa.webp', './images/texture_image/Halwa.webp');
      modelImg2('./images/250mlTerraPack.webp', './images/texture_image/TerraPack.webp');
      modelImg3('./images/texture_image/250mlanandhast.webp', './images/texture_image/250AnandhasTransparent.webp');
      image1.parentElement.parentElement.style.display = 'unset';
      image2.parentElement.parentElement.style.display = 'unset';
      image3.parentElement.parentElement.style.display = 'unset';
      document.getElementById('texturesContainer').style.display = 'unset';
      model_text.innerHTML = '250ml Round Container';
      uploadPlain.innerHTML = '* Design Size: 2908px x 448px (W x H)';
      break;
    case 'glass250_ml':
      ChangeModel.src = './glb_files/logo_250ml glass round.glb';
      modelImg1('./images/250MLHalwa.webp', './images/texture_image/Halwa.webp');
      modelImg2('./images/250mlTerraPack.webp', './images/texture_image/TerraPack.webp');
      modelImg3('./images/250 ml round_t.webp', './images/texture_image/250ml Round.webp');
      image1.parentElement.parentElement.style.display = 'none';
      image2.parentElement.parentElement.style.display = 'none';
      image3.parentElement.parentElement.style.display = 'none';
      document.getElementById('texturesContainer').style.display = 'none';
      model_text.innerHTML = '250ml Glass Round';
      uploadPlain.innerHTML = '';
      break;
    case 'round300_ml':
      ChangeModel.src ='./glb_files/logo_300 ml round.glb';
      modelImg1('./images/300ml_round_terra_1.webp', './images/texture_image/300ml_round_terra_1.png');
      modelImg2('./images/300ml_round_terra_2.webp', './images/texture_image/300ml_round_terra_2.png');
      modelImg3('./images/300ml_round_terra_3.webp', './images/texture_image/300ml_round_terra_3.png');
      image1.parentElement.parentElement.style.display = 'unset';
      image2.parentElement.parentElement.style.display = 'unset';
      image3.parentElement.parentElement.style.display = 'unset';
      document.getElementById('texturesContainer').style.display = 'unset';
      model_text.innerHTML = '300ml Round Container';
      uploadPlain.innerHTML = '* Design Size: 12117px x 2680px (W x H)';
      break;
      // 500 ml round container
    case 'round500_ml':
      ChangeModel.src ='./glb_files/logo_500ml round container.glb';
      modelImg1('./images/500ml_round_trigger.webp', './images/500ml_round_trigger.webp');
      modelImg2('./images/500ml_round_terra.webp', './images/500ml_round_terra.webp');
      modelImg3('./images/500ml_round_rasagulla.webp', './images/500ml_round_rasagulla.webp');
      image1.parentElement.parentElement.style.display = 'unset';
      image2.parentElement.parentElement.style.display = 'unset';
      image3.parentElement.parentElement.style.display = 'none';
      document.getElementById('texturesContainer').style.display = 'unset';
      model_text.innerHTML = '500ml Round Container';
      uploadPlain.innerHTML = '* Design Size: 2890px x 886px (W x H)';
      break;
      
    case 'container450_ml':
      ChangeModel.src ='./glb_files/logo_500gms450ml container.glb';
      modelImg1('./images/500450mlterrapack.webp', './images/texture_image/450 ml-01.webp');
      modelImg2('./images/500450mlsangees.webp', './images/texture_image/Sangeethas.webp');
      modelImg3('./images/500450mltemplecity.webp', './images/texture_image/Temple City.webp');
      image1.parentElement.parentElement.style.display = 'unset';
      image2.parentElement.parentElement.style.display = 'unset';
      image3.parentElement.parentElement.style.display = 'unset';
      document.getElementById('texturesContainer').style.display = 'unset';
      model_text.innerHTML = '500gms/450ml Container';
      uploadPlain.innerHTML = '* Design Size: 2923px x 748px (W x H)';

      break;
    case 'container500_ml':
      ChangeModel.src ='./glb_files/logo_500ml container.glb';
      modelImg1('./images/500mldevi.webp', './images/texture_image/Devi Restaurtant-01.webp');
      modelImg2('./images/500mlbriyani.webp', './images/texture_image/500 ml-01Briyani.webp');
      modelImg3('./images/500mlrasagula.webp', './images/texture_image/Nellai lalla Rasagulla.webp');
      image1.parentElement.parentElement.style.display = 'unset';
      image2.parentElement.parentElement.style.display = 'unset';
      image3.parentElement.parentElement.style.display = 'unset';
      document.getElementById('texturesContainer').style.display = 'unset';
      model_text.innerHTML = '500ml Container';
      uploadPlain.innerHTML = '* Design Size: 2770px x 886px (W x H)';
      break;
      // 500ml rectangular container
    case 'rectangular500_ml':
      ChangeModel.src ='./glb_files/logo_500ml rectangular container .glb';
      modelImg1('./images/500mlRectangularGokul.webp', './images/texture_image/750gms Rectangle Lid.webp');
      modelImg2('./images/500mlRectangularBiriyani.webp', './images/texture_image/750 gms Lid-01.webp');
      image1.parentElement.parentElement.style.display = 'unset';
      image2.parentElement.parentElement.style.display = 'unset';
      image3.parentElement.parentElement.style.display = 'none';
      document.getElementById('texturesContainer').style.display = 'unset';
      model_text.innerHTML = '500ml Rectangular Container';
      uploadPlain.innerHTML = '* Design Size: 1926px x 1289px (W x H)';
      break;
    case 'rectangular650_ml':
      ChangeModel.src ='./glb_files/logo_650ml rectangular container .glb';
      modelImg1('./images/650ml rectangular_t.webp', './images/texture_image/750 gms Lid-01.webp');
      modelImg2('./images/650ml rectangular.webp', './images/texture_image/750gms Rectangle Lid.webp');
      image1.parentElement.parentElement.style.display = 'unset';
      image2.parentElement.parentElement.style.display = 'unset';
      image3.parentElement.parentElement.style.display = 'none';
      document.getElementById('texturesContainer').style.display = 'unset';
      model_text.innerHTML = '650ml Rectangular Container';
      uploadPlain.innerHTML = '* Design Size: 1926px x 1289px (W x H)';
      break;
    case 'roundContainer750_ml':
      ChangeModel.src ='./glb_files/logo_750ml round container.glb';
      modelImg1('./images/750mlroundbriyani.webp', './images/texture_image/750 ml briyani-01.webp');
      modelImg2('./images/750mlrounddevi.webp', './images/texture_image/Devi Restaurtant-01 750.webp');
      modelImg3('./images/texture_image/750mlharibhavanamt.webp', './images/texture_image/Haribavhanam 750.webp');
      image1.parentElement.parentElement.style.display = 'unset';
      image2.parentElement.parentElement.style.display = 'unset';
      image3.parentElement.parentElement.style.display = 'unset';
      document.getElementById('texturesContainer').style.display = 'unset';
      model_text.innerHTML = '750ml Round Container';
      uploadPlain.innerHTML = '* Design Size: 4360px x 701px (W x H)';
      break;
    case 'rectangular750_ml':
      ChangeModel.src ='./glb_files/logo_750ml rectangular container .glb';
      modelImg1('./images/750ml rectangular.webp', './images/texture_image/750gms Rectangle Lid.webp');
      modelImg2('./images/750mrectterrapck.webp', './images/texture_image/750 gms Lid-01.webp');
      image1.parentElement.parentElement.style.display = 'unset';
      image2.parentElement.parentElement.style.display = 'unset';
      image3.parentElement.parentElement.style.display = 'none';
      document.getElementById('texturesContainer').style.display = 'unset';
      model_text.innerHTML = '750ml Rectangular Container';
      uploadPlain.innerHTML = '* Design Size: 1926px x 1289px (W x H)';
      break;
    case 'sweet250_ml':
      ChangeModel.src ='./glb_files/logo_250 gms sweet.glb';
      modelImg1('./images/250gms sweet_t.webp', './images/texture_image/250 sweet first.webp');
      modelImg2('./images/250sweetboxgourmet.webp', './images/texture_image/250 sweet texture 2.webp');
      modelImg3('./images/250sweetcarrot.webp', './images/texture_image/250 sweet texture.webp');
      image1.parentElement.parentElement.style.display = 'unset';
      image2.parentElement.parentElement.style.display = 'unset';
      image3.parentElement.parentElement.style.display = 'unset';
      document.getElementById('texturesContainer').style.display = 'unset';
      model_text.innerHTML = '250gms Sweet Box';
      uploadTop.innerHTML = '* Design Size: 1461px x 1100px (W x H)';
      uploadBottom.innerHTML = '* Design Size: 5533px x 404px (W x H)';
      break;
    case 'sweet250_ml_te':
      ChangeModel.src ='./glb_files/logo_250_gms_te_sb.glb';
      modelImg1('./images/250gmsDevi.webp', './images/texture_image/250 sweet first.webp');
      modelImg2('./images/250_te_diwali.webp', './images/texture_image/250 sweet texture 2.webp');
      image1.parentElement.parentElement.style.display = 'unset';
      image2.parentElement.parentElement.style.display = 'unset';
      image3.parentElement.parentElement.style.display = 'none';
      document.getElementById('texturesContainer').style.display = 'unset';
      model_text.innerHTML = 'TE 250 G Sweet Box';
      uploadTop.innerHTML = `* Design Size: 503px x 394px (W x H) <span class="openModelDimensions" data-sizeImg="./images/size_images/250_lid.png" onclick="openSizeModel(this)"> View Size</span>`;
      uploadBottom.innerHTML = `* Design Size: 742px x 633px (W x H) <span class="openModelDimensions" data-sizeImg="./images/size_images/250_bottom.jpg" onclick="openSizeModel(this)"> View Size</span>`;
      break;
    case 'sweet500_ml_te':
      ChangeModel.src ='./glb_files/logo_500_gms_te_sb.glb';
      modelImg1('./images/500gmsDevi.webp', './images/texture_image/250 sweet first.webp');
      modelImg2('./images/500_te_terra.webp', './images/texture_image/250 sweet texture 2.webp');
      image1.parentElement.parentElement.style.display = 'unset';
      image2.parentElement.parentElement.style.display = 'unset';
      image3.parentElement.parentElement.style.display = 'none';
      document.getElementById('texturesContainer').style.display = 'unset';
      model_text.innerHTML = 'TE 500 G Sweet Box';
      uploadTop.innerHTML = `* Design Size: 2064px x 1463px (W x H) <span class="openModelDimensions" data-sizeImg="./images/size_images/500_lid.png" onclick="openSizeModel(this)">View Size</span>`;
      uploadBottom.innerHTML = `* Design Size: 7446px x 403px (W x H) <span class="openModelDimensions" data-sizeImg="./images/size_images/500_bottom.png" onclick="openSizeModel(this)">View Size</span>`;
      break;
    case 'sweet500_ml':
      ChangeModel.src ='./glb_files/logo_500gms sweet box .glb';
      modelImg1('./images/texture_image/500gmsswertt.webp', './images/texture_image/500gmsSweetAnandhaas.webp');
      modelImg2('./images/500gmssweetgowkrishna.webp', './images/texture_image/500 1.webp');
      modelImg3('./images/500gmssweetvishnu.webp', './images/texture_image/500 2.webp');
      image1.parentElement.parentElement.style.display = 'unset';
      image2.parentElement.parentElement.style.display = 'unset';
      image3.parentElement.parentElement.style.display = 'unset';
      document.getElementById('texturesContainer').style.display = 'unset';
      model_text.innerHTML = '500gms Sweet Box';
      uploadTop.innerHTML = '* Design Size: 2064px x 1463px (W x H)';
      uploadBottom.innerHTML = '* Design Size: 7446px x 403px (W x H)';
      break;
    // 1000gms sweet box
    case 'sweet1000_gms':
      ChangeModel.src ='./glb_files/logo_1000gms sweet box .glb';
      modelImg1('./images/1000gms_sweet_txt1.webp', './images/texture_image/1000gms_sweet_texture_img.webp');
      modelImg2('./images/500gmssweetgowkrishna.webp', './images/texture_image/500 1.webp');
      modelImg3('./images/500gmssweetvishnu.webp', './images/texture_image/500 2.webp');
      image1.parentElement.parentElement.style.display = 'unset';
      image2.parentElement.parentElement.style.display = 'none';
      image3.parentElement.parentElement.style.display = 'none';
      document.getElementById('texturesContainer').style.display = 'unset';
      model_text.innerHTML = '1Kg Sweet Box';
      uploadPlain.innerHTML = '* Design Size: 1926px x 1289px (W x H)';
      break;
    case 'round1000_ml':
      ChangeModel.src ='./glb_files/logo_1000 ml round.glb';
      modelImg1('./images/1000mlcontainer_t.webp', './images/texture_image/1000 mlt.webp');
      modelImg2('./images/1000mlterrapack.webp', './images/texture_image/1000 ml-01t.webp');
      modelImg3('./images/texture_image/1000mlharibhavanamt.webp', './images/texture_image/Haribavhanam 1000t.webp');
      image1.parentElement.parentElement.style.display = 'unset';
      image2.parentElement.parentElement.style.display = 'unset';
      image3.parentElement.parentElement.style.display = 'unset';
      document.getElementById('texturesContainer').style.display = 'unset';
      model_text.innerHTML = '1000ml Round Container';
      uploadPlain.innerHTML = '* Design Size: 4153px x 929px (W x H)';
      break;

    default:
      alert('Warning!! Dont Interfere with the Code');
      break;
  }
}

// Attach click event to all elements with class 'openModelDimensions'
 const modal = document.getElementById('sizeModal');
    const modalImage = document.getElementById('modalImage');
    const closeBtn = document.querySelector('.modal .close');
  

    function openSizeModel(linkButton) {
      console.log("Button link clicked");
      const imgSrc = linkButton.getAttribute('data-sizeImg');
      modalImage.src = imgSrc;
      modal.style.display = 'block';
    }

    // Close modal when close button is clicked
    closeBtn.addEventListener('click', function () {
      modal.style.display = 'none';
      modalImage.src = ''; // Clear image
    });

    // Optional: Close modal when clicking outside modal content
    window.addEventListener('click', function (event) {
      if (event.target === modal) {
        modal.style.display = 'none';
        modalImage.src = '';
      }
    });
  

const editTool = document.getElementById('editMainBtn');
const textureImg1 = document.getElementById('textImg1');
const textureImg2 = document.getElementById('textImg2');
const textureImg3 = document.getElementById('textImg3');
const textureImg4 = document.getElementById('textImg4');
const textap1 = document.getElementById('texturebtn1');
const textap2 = document.getElementById('texturebtn2');
const textap3 = document.getElementById('texturebtn3');
const textap4 = document.getElementById('texturebtn4');


// const textap1 = document.getElementById('texturebtn1');


// textureImg1.src = "../images/120mlTerraPack.webp"
const textModel = document.getElementById('preview_model');


if (textap1.dataset.checkId == "terra120"){
  textureImg1.src = "./images/120mlTerraPack.webp"
}
else if (textap1.dataset.checkId == "terra220"){
  textureImg1.src = "./images/120MLHalwa.webp"
}



function changeModelTexture(imagePath) {
  const viewer = document.getElementById("preview_model");
  const reader = new FileReader();

  reader.addEventListener('load', async function () {
    const texture = await viewer.createTexture(reader.result);

    const targetMaterialName = 'Texture';
    const targetMaterial = viewer.model.materials.find(material => material.name === targetMaterialName);

    if (targetMaterial) {
      targetMaterial.pbrMetallicRoughness.baseColorTexture.setTexture(texture);
    } else {
      console.error(`Material with name '${targetMaterialName}' not found.`);
    }
  });

  // Read the image file using FileReader
  fetch(imagePath)
    .then(response => response.blob())
    .then(blob => reader.readAsDataURL(blob))
    .catch(error => console.error('Error loading image:', error));
}

  // exit export pop up


  // Showing Form when clicked export
  function closeForm(){
    const showModel = document.getElementById('details_model_id');
    getName.value = '';
    getEmail1.value = '';
    getPhoneNumber.value = '';
    getOtpInput.value = '';
  showModel.classList.remove('show');
  }


// Showing Form when clicked export
function exportFunction(){
  const showModel = document.getElementById('details_model_id');
  showModel.classList.add('show');
}

var getModelDialog = document.getElementById('details_model_id');

document.addEventListener("keydown", function(event){
  if (getModelDialog.classList.contains('show')){
    if (event.key === 'Escape' || event.keyCode === 27) {
      closeForm();
    }
  }
})


if (window.innerWidth <= 500){
  var isDesktopView = window.confirm("Do you want to open the desktop view?");
            
  // If the user clicks OK, prevent user scaling
  if (isDesktopView) {
      // Set user-scalable to 'no' to prevent zooming
      document.querySelector('meta[name="viewport"]').setAttribute('content', 'width=device-width, initial-scale=1.0, user-scalable=no');
  }

}


