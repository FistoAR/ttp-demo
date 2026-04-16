For web appilcation:

When need to add a new product.
You need the following model files (minimum):
1. a model for logo
2. a model for texture applying (without any default textures applied - plain)
3. a model with texture applied (if needed)

You have to make changes in the following files:

logoEdit.html
script2.js
script3.js

logoEdit.html:

duplicate the entire column:
(for example duplicated one)

<div class="col-6">
    <a onclick="openGLB('rectangular500_ml');showOneTexture();">
    <div class="card">
        <div class="card-image"><img src="./images/500 ml rectangular container.webp" alt=""></div>
        <div class="card-body">
        <p class="card-text">500ml Rectangular Container</p>

        </div>
    </div>
    </a>
</div>


script2.js:
1. inside function logoFetch.addEventListener('click', (e) => {...}) {line 795}
2. inside function openGLB(element) {line 934}


script3.js:
Add in the following functions of corresponding lines:
1. 23 - changeModel2() 
2. 205 - textbtn1.addEventListener('click', function(){...})
3. textbtn2.addEventListener('click', function(){...}) - if there is a second texture model
4. textbtn3.addEventListener('click', function(){...}) - if there is a third texture model
5. uploadBtn.addEventListener('click', (e) => { ... switch () {}...})
6. document.getElementById('patternbtn1').addEventListener('click', function (e) {...})
7. document.getElementById('patternbtn2').addEventListener('click', function (e) {...})
8. document.getElementById('patternbtn3').addEventListener('click', function (e) {...})
9. function changeModel(){...}
10. document.addEventListener("DOMContentLoaded", function(){ if ( modelviewer.src.endsWit )...}) - line 1815 or after
11. function switchModelToTexture() {...}
12. document.addEventListener("DOMContentLoaded", function(){
    // Get the 'model-viewer' element
    var modelviewer1 = document.getElementById('preview_model');
...}) - if (storedSrc && modelName1) 

refer the pattern in the above functions and add accordingly.

Mostly switch case and if else only be used here..
