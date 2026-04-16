const image1 = document.getElementById('textureImg1');
const image2 = document.getElementById('textureImg2');
const image3 = document.getElementById('textureImg3');

const textbtn1 = document.getElementById('texturebtn1');
const textbtn2 = document.getElementById('texturebtn2');
const textbtn3 = document.getElementById('texturebtn3');

const pattern1 = document.getElementById('patternbtn1');
const pattern2 = document.getElementById('patternbtn2');
const pattern3 = document.getElementById('patternbtn3');

var dropdownShown = document.cookie.includes('dropdownShown=true');

var pattern_img1;
var pattern_img2;
var pattern_img3;

var username = localStorage.getItem("name_terra");
var usermail = localStorage.getItem("email_terra");
var userphone = localStorage.getItem("phone_terra");

function changeModel2() {
    const get_current = modelviewer.src;
    switch(true){
        case get_current.endsWith('glb_files/120ml_round_terra_t.glb'):
            modelviewer.src = './glb_files/logo_120 ml round.glb';
            break;
        case get_current.endsWith('glb_files/120ml_round_terra_1.glb'):
            modelviewer.src = './glb_files/logo_120 ml round.glb';
            break;
        case get_current.endsWith('glb_files/120ml_round_terra_2.glb'):
            modelviewer.src = './glb_files/logo_120 ml round.glb';
            break;
        case get_current.endsWith('glb_files/120ml_round_terra_3.glb'):
            modelviewer.src = './glb_files/logo_120 ml round.glb';
            break;

        case get_current.endsWith('glb_files/250 ml round_t.glb'):
            modelviewer.src = './glb_files/logo_250 ml round.glb';
            break;
        case get_current.endsWith('glb_files/250 ml round_thalwa.glb'):
            modelviewer.src = './glb_files/logo_250 ml round.glb';
            break;
        case get_current.endsWith('glb_files/250 ml round_terra.glb'):
            modelviewer.src = './glb_files/logo_250 ml round.glb';
            break;
        case get_current.endsWith('glb_files/250 ml round_t2.glb'):
            modelviewer.src = './glb_files/logo_250 ml round.glb';
            break;

        case get_current.endsWith('glb_files/250ml glass round_t.glb'):
            modelviewer.src = './glb_files/logo_250ml glass round.glb';
            break;
            
        case get_current.endsWith('glb_files/300ml_round_t.glb'):
            modelviewer.src = './glb_files/logo_300 ml round.glb';
            break;
        case get_current.endsWith('glb_files/300ml_round_terra_1.glb'):
            modelviewer.src = './glb_files/logo_300 ml round.glb';
            break;
        case get_current.endsWith('glb_files/300ml_round_terra_2.glb'):
            modelviewer.src = './glb_files/logo_300 ml round.glb';
            break;
        case get_current.endsWith('glb_files/300ml_round_terra_3.glb'):
            modelviewer.src = './glb_files/logo_300 ml round.glb';
            break;

        case get_current.endsWith('glb_files/500gms&450ml container_t.glb'):
            modelviewer.src = './glb_files/logo_500gms450ml container.glb';
            break;
        case get_current.endsWith('glb_files/500gms&450ml container_templecity.glb'):
            modelviewer.src = './glb_files/logo_500gms450ml container.glb';
            break;
        case get_current.endsWith('glb_files/500gms&450ml container_terra.glb'):
            modelviewer.src = './glb_files/logo_500gms450ml container.glb';
            break;
        case get_current.endsWith('glb_files/500gms&450ml container_tsangeethas.glb'):
            modelviewer.src = './glb_files/logo_500gms450ml container.glb';
            break;

        case get_current.endsWith('glb_files/500ml container_t.glb'):
            modelviewer.src = './glb_files/logo_500ml container.glb';
            break;
        case get_current.endsWith('glb_files/500ml container_terra.glb'):
            modelviewer.src = './glb_files/logo_500ml container.glb';
            break;
        case get_current.endsWith('glb_files/500ml container_trasagulla.glb'):
            modelviewer.src = './glb_files/logo_500ml container.glb';
            break;
        case get_current.endsWith('glb_files/500ml container_trigger.glb'):
            modelviewer.src = './glb_files/logo_500ml container.glb';
            break;

        case get_current.endsWith('glb_files/500ml round container_t.glb'):
            modelviewer.src = './glb_files/logo_500ml round container.glb';
            break;
        case get_current.endsWith('glb_files/500ml round_container_terra.glb'):
            modelviewer.src = './glb_files/logo_500ml round container.glb';
            break;
        case get_current.endsWith('glb_files/500ml round_container_trasagulla.glb'):
            modelviewer.src = './glb_files/logo_500ml round container.glb';
            break;
        case get_current.endsWith('glb_files/500ml round_container_trigger.glb'):
            modelviewer.src = './glb_files/logo_500ml round container.glb';
            break;

        case get_current.endsWith('glb_files/750ml round container_t.glb'):
            modelviewer.src = './glb_files/logo_750ml round container.glb';
            break;
        case get_current.endsWith('glb_files/750ml round container_tbiriyani.glb'):
            modelviewer.src = './glb_files/logo_750ml round container.glb';
            break;
        case get_current.endsWith('glb_files/750ml round container_thari.glb'):
            modelviewer.src = './glb_files/logo_750ml round container.glb';
            break;
        case get_current.endsWith('glb_files/750ml round container_trigger.glb'):
            modelviewer.src = './glb_files/logo_750ml round container.glb';
            break;


        case get_current.endsWith('glb_files/500ml rectangular_t.glb'):
            modelviewer.src = './glb_files/logo_500ml rectangular container .glb';
            break;

        case get_current.endsWith('glb_files/500ml rectangular_tgokul.glb'):
            modelviewer.src = './glb_files/logo_500ml rectangular container .glb';
            break;
        case get_current.endsWith('glb_files/500ml rectangular_terra.glb'):
            modelviewer.src = './glb_files/logo_500ml rectangular container .glb';
            break;

        case get_current.endsWith('glb_files/650ml rectangular_t.glb'):
            modelviewer.src = './glb_files/logo_650ml rectangular container .glb';
            break;
        case get_current.endsWith('glb_files/650ml rectangular_tgokul.glb'):
            modelviewer.src = './glb_files/logo_650ml rectangular container .glb';
            break;
        case get_current.endsWith('glb_files/650ml rectangular_terra.glb'):
            modelviewer.src = './glb_files/logo_650ml rectangular container .glb';
            break;
        
        case get_current.endsWith('glb_files/750ml rectangular_t.glb'):
            modelviewer.src = './glb_files/logo_750ml rectangular container .glb';
            break;
        case get_current.endsWith('glb_files/750ml rectangular_tgokul.glb'):
            modelviewer.src = './glb_files/logo_750ml rectangular container .glb';
            break;
        case get_current.endsWith('glb_files/750ml rectangular_terra.glb'):
            modelviewer.src = './glb_files/logo_750ml rectangular container .glb';
            break;

        case get_current.endsWith('glb_files/250gms sweet_t.glb'):
            modelviewer.src = './glb_files/logo_250 gms sweet.glb';
            break;
        case get_current.endsWith('glb_files/250gms sweet_tbites.glb'):
            modelviewer.src = './glb_files/logo_250 gms sweet.glb';
            break;
        case get_current.endsWith('glb_files/250gms sweet_tcarrot.glb'):
            modelviewer.src = './glb_files/logo_250 gms sweet.glb';
            break;
        case get_current.endsWith('glb_files/250gms sweet_tnellai.glb'):
            modelviewer.src = './glb_files/logo_250 gms sweet.glb';
            break;
        
        case get_current.endsWith('glb_files/devi_250_gms_te_sb.glb'):
            modelviewer.src = './glb_files/logo_250_gms_te_sb.glb';
            break;
        case get_current.endsWith('glb_files/250_te_diwali.glb'):
            modelviewer.src = './glb_files/logo_250_gms_te_sb.glb';
            break;
        
        case get_current.endsWith('glb_files/devi_500_gms_te_sb.glb'):
            modelviewer.src = './glb_files/logo_500_gms_te_sb.glb';
            break;        
        case get_current.endsWith('glb_files/500_te_terra.glb'):
            modelviewer.src = './glb_files/logo_500_gms_te_sb.glb';
            break;

        case get_current.endsWith('glb_files/500gms sweet_t.glb'):
            modelviewer.src = './glb_files/logo_500gms sweet box .glb';
            break;
        case get_current.endsWith('glb_files/500gms sweet_t1.glb'):
            modelviewer.src = './glb_files/logo_500gms sweet box .glb';
            break;
        case get_current.endsWith('glb_files/500gms sweet_t3.glb'):
            modelviewer.src = './glb_files/logo_500gms sweet box .glb';
            break;
        case get_current.endsWith('glb_files/500gms sweet_t2.glb'):
            modelviewer.src = './glb_files/logo_500gms sweet box .glb';
            break;

        case get_current.endsWith('glb_files/1000gms sweet_t.glb'):
            modelviewer.src = './glb_files/logo_1000gms sweet box .glb';
            break;

        case get_current.endsWith('glb_files/1000mlcontainer_t.glb'):
            modelviewer.src = './glb_files/logo_1000 ml round.glb';
            break;
        case get_current.endsWith('glb_files/1000mlcontainer_terra.glb'):
            modelviewer.src = './glb_files/logo_1000 ml round.glb';
            break;
        case get_current.endsWith('glb_files/1000mlcontainer_thari.glb'):
            modelviewer.src = './glb_files/logo_1000 ml round.glb';
            break;
        case get_current.endsWith('glb_files/1000mlcontainer_trigger.glb'):
            modelviewer.src = './glb_files/logo_1000 ml round.glb';
            break;
    }
    showPattern();
}

function changeModelf(newModel) {
    const model_viewer = document.getElementById('preview_model');
    model_viewer.src = newModel;
}
function modelImg1(model1, model01){
    const textureImg = document.getElementById('textureImg1');
    textureImg.src = model1;
    textureImg.setAttribute("data-original-image", model01);
}
function modelImg2(model2, model02){
    const textureImg = document.getElementById('textureImg2');
    textureImg.src = model2;
    textureImg.setAttribute("data-original-image", model02);
}
function modelImg3(model3, model03){
    const textureImg = document.getElementById('textureImg3');
    textureImg.src = model3;
    textureImg.setAttribute("data-original-image", model03);
}


function hidePattern(){
    document.getElementById('Pattern-Container').style.display = 'none';
}

function showPattern(){
    document.getElementById('Pattern-Container').style.display = 'unset';
}


const get_model_src = modelviewer.src;
textbtn1.addEventListener('click', function(){
    const get_model_src = modelviewer.src;
   
    switch(get_model_src){
        case './glb_files/logo_120 ml round.glb':
            modelviewer.src = './glb_files/120ml_round_terra_1.glb';;
            break;
        case './glb_files/120ml_round_terra_t.glb':
            modelviewer.src = './glb_files/120ml_round_terra_1.glb';;
            break;
        case './glb_files/120ml_round_terra_2.glb':
            modelviewer.src = './glb_files/120ml_round_terra_1.glb';;
            break;
        case './glb_files/120ml_round_terra_3.glb':
            modelviewer.src = './glb_files/120ml_round_terra_1.glb';;
            break;

        case './glb_files/logo_250 ml round.glb':
            modelviewer.src = './glb_files/250 ml round_thalwa.glb';
            break;
        case './glb_files/250 ml round_terra.glb':
            modelviewer.src = './glb_files/250 ml round_thalwa.glb';
            break;
        case './glb_files/250 ml round_t2.glb':
            modelviewer.src = './glb_files/250 ml round_thalwa.glb';
            break;
        case './glb_files/250 ml round_t.glb':
            modelviewer.src = './glb_files/250 ml round_thalwa.glb';
            break;
        case './glb_files/logo_250ml glass round.glb':
            modelviewer.src = './glb_files/250ml glass round_t.glb';
            break;
        
        case './glb_files/logo_300 ml round.glb':
            modelviewer.src = './glb_files/300ml_round_terra_1.glb';
            break;        
        case './glb_files/300ml_round_t.glb':
            modelviewer.src = './glb_files/300ml_round_terra_1.glb';
            break;        
        case './glb_files/300ml_round_terra_2.glb':
            modelviewer.src = './glb_files/300ml_round_terra_1.glb';
            break;        
        case './glb_files/300ml_round_terra_3.glb':
            modelviewer.src = './glb_files/300ml_round_terra_1.glb';
            break;
        

        case './glb_files/logo_500gms450ml container.glb':
            modelviewer.src = './glb_files/500gms&450ml container_terra.glb';
            break;
        case './glb_files/500gms&450ml container_t.glb':
            modelviewer.src = './glb_files/500gms&450ml container_terra.glb';
            break;
        case './glb_files/500gms&450ml container_tsangeethas.glb':
            modelviewer.src = './glb_files/500gms&450ml container_terra.glb';
            break;
        case './glb_files/500gms&450ml container_templecity.glb':
            modelviewer.src = './glb_files/500gms&450ml container_terra.glb';
            break;
        case './glb_files/logo_500ml container.glb':
            modelviewer.src = './glb_files/500ml container_trigger.glb';
            break;
        case './glb_files/500ml container_t.glb':
            modelviewer.src = './glb_files/500ml container_trigger.glb';
            break;
        case './glb_files/500ml container_terra.glb':
            modelviewer.src = './glb_files/500ml container_trigger.glb';
            break;
        case './glb_files/500ml container_trasagulla.glb':
            modelviewer.src = './glb_files/500ml container_trigger.glb';
            break;
            // 500ml round container
        case './glb_files/logo_500ml round container.glb':
            modelviewer.src = './glb_files/500ml round_container_trigger.glb';
            break;
        case './glb_files/500ml round container_t.glb':
            modelviewer.src = './glb_files/500ml round_container_trigger.glb';
            break;
        case './glb_files/500ml round_container_trasagulla.glb':
            modelviewer.src = './glb_files/500ml round_container_trigger.glb';
            break;
        case './glb_files/500ml round_container_terra.glb':
            modelviewer.src = './glb_files/500ml round_container_trigger.glb';
            break;
            // 500ml round container end
        case './glb_files/750ml round container_t.glb':
            modelviewer.src = './glb_files/750ml round container_tbiriyani.glb';
            break;
        case './glb_files/logo_750ml round container.glb':
            modelviewer.src = './glb_files/750ml round container_tbiriyani.glb';
            break;
        case './glb_files/750ml round container_trigger.glb':
            modelviewer.src = './glb_files/750ml round container_tbiriyani.glb';
            break;
        case './glb_files/750ml round container_thari.glb':
            modelviewer.src = './glb_files/750ml round container_tbiriyani.glb';
            break;
        case './glb_files/logo_500ml rectangular container .glb':
            modelviewer.src = './glb_files/500ml rectangular_tgokul.glb';
            break;
        case './glb_files/500ml rectangular_t.glb':
            modelviewer.src = './glb_files/500ml rectangular_tgokul.glb';
            break;
        case './glb_files/500ml rectangular_terra.glb':
            modelviewer.src = './glb_files/500ml rectangular_tgokul.glb';
            break;
        // 650ml rectangular
        case './glb_files/650ml rectangular_t.glb':
            modelviewer.src = './glb_files/650ml rectangular_tgokul.glb';
            break;
        case './glb_files/logo_650ml rectangular container .glb':
            modelviewer.src = './glb_files/650ml rectangular_tgokul.glb';
            break;
        case './glb_files/650ml rectangular_terra.glb':
            modelviewer.src = './glb_files/650ml rectangular_tgokul.glb';
            break;

        case './glb_files/750ml rectangular_t.glb':
            modelviewer.src = './glb_files/750ml rectangular_tgokul.glb';
            break;
        case './glb_files/logo_750ml rectangular container .glb':
            modelviewer.src = './glb_files/750ml rectangular_tgokul.glb';
            break;
        case './glb_files/750ml rectangular_terra.glb':
            modelviewer.src = './glb_files/750ml rectangular_tgokul.glb';
            break;
        case './glb_files/250gms sweet_t.glb':
            modelviewer.src = './glb_files/250gms sweet_tnellai.glb';
            break;
        case './glb_files/logo_250 gms sweet.glb':
            modelviewer.src = './glb_files/250gms sweet_tnellai.glb';
            break;
        
        case './glb_files/250gms sweet_tbites.glb':
            modelviewer.src = './glb_files/250gms sweet_tnellai.glb';
            break;
        case './glb_files/250gms sweet_tcarrot.glb':
            modelviewer.src = './glb_files/250gms sweet_tnellai.glb';
            break;

        case './glb_files/logo_250_gms_te_sb.glb':
            modelviewer.src = './glb_files/devi_250_gms_te_sb.glb';
            break;
        case './glb_files/250_te_diwali.glb':
            modelviewer.src = './glb_files/devi_250_gms_te_sb.glb';
            break;
        
        case './glb_files/logo_500_gms_te_sb.glb':
            modelviewer.src = './glb_files/devi_500_gms_te_sb.glb';
            break;
        case './glb_files/500_te_terra.glb':
            modelviewer.src = './glb_files/devi_500_gms_te_sb.glb';
            break;

        case './glb_files/logo_500gms sweet box .glb':
            modelviewer.src = './glb_files/500gms sweet_t2.glb';
            break;
        case './glb_files/500gms sweet_t.glb':
            modelviewer.src = './glb_files/500gms sweet_t2.glb';
            break;
        case './glb_files/500gms sweet_t1.glb':
            modelviewer.src = './glb_files/500gms sweet_t2.glb';
            break;
        case './glb_files/500gms sweet_t3.glb':
            modelviewer.src = './glb_files/500gms sweet_t2.glb';
            break;
// 1000 gms sweet box
        case './glb_files/logo_1000gms sweet box .glb':
            modelviewer.src = './glb_files/1000gms sweet_inipps.glb';
            break;
        case './glb_files/1000gms sweet_t.glb':
            modelviewer.src = './glb_files/1000gms sweet_inipps.glb';
            break;
            
        case './glb_files/logo_1000 ml round.glb':
            modelviewer.src = './glb_files/1000mlcontainer_trigger.glb';
            break;  
        case './glb_files/1000mlcontainer_t.glb':
            modelviewer.src = './glb_files/1000mlcontainer_trigger.glb';
            break;
        case './glb_files/1000mlcontainer_terra.glb':
            modelviewer.src = './glb_files/1000mlcontainer_trigger.glb';
            break;
        case './glb_files/1000mlcontainer_thari.glb':
            modelviewer.src = './glb_files/1000mlcontainer_trigger.glb';
            break;
    }
    
});

textbtn2.addEventListener('click', function(){
    const get_model_src = modelviewer.src;

    switch(get_model_src){
        case './glb_files/logo_120 ml round.glb':
            modelviewer.src = './glb_files/120ml_round_terra_2.glb';;
            break;
        case './glb_files/120ml_round_terra_t.glb':
            modelviewer.src = './glb_files/120ml_round_terra_2.glb';;
            break;
        case './glb_files/120ml_round_terra_1.glb':
            modelviewer.src = './glb_files/120ml_round_terra_2.glb';;
            break;
        case './glb_files/120ml_round_terra_3.glb':
            modelviewer.src = './glb_files/120ml_round_terra_2.glb';;
            break;
            
        case './glb_files/logo_250 ml round.glb':
            modelviewer.src = './glb_files/250 ml round_terra.glb';
            break;
        case './glb_files/250 ml round_t.glb':
            modelviewer.src = './glb_files/250 ml round_terra.glb';
            break;
        case './glb_files/250 ml round_thalwa.glb':
            modelviewer.src = './glb_files/250 ml round_terra.glb';
            break;
        case './glb_files/250 ml round_t2.glb':
            modelviewer.src = './glb_files/250 ml round_terra.glb';
            break;
        case './glb_files/logo_250ml glass round.glb':
            modelviewer.src = './glb_files/250ml glass round_t.glb';
            break;
            
        case './glb_files/logo_300 ml round.glb':
            modelviewer.src = './glb_files/300ml_round_terra_2.glb';
            break;
        case './glb_files/300ml_round_t.glb':
            modelviewer.src = './glb_files/300ml_round_terra_2.glb';
            break;
        case './glb_files/300ml_round_terra_1.glb':
            modelviewer.src = './glb_files/300ml_round_terra_2.glb';
            break;
        case './glb_files/300ml_round_terra_3.glb':
            modelviewer.src = './glb_files/300ml_round_terra_2.glb';
            break;

        case './glb_files/500gms&450ml container_t.glb':
            modelviewer.src = './glb_files/500gms&450ml container_tsangeethas.glb';
            break;
        case './glb_files/logo_500gms450ml container.glb':
            modelviewer.src = './glb_files/500gms&450ml container_tsangeethas.glb';
            break;
        case './glb_files/500gms&450ml container_terra.glb':
            modelviewer.src = './glb_files/500gms&450ml container_tsangeethas.glb';
            break;
        case './glb_files/500gms&450ml container_templecity.glb':
            modelviewer.src = './glb_files/500gms&450ml container_tsangeethas.glb';
            break;
        case './glb_files/500ml container_t.glb':
            modelviewer.src = './glb_files/500ml container_terra.glb';
            break;
        case './glb_files/logo_500ml container.glb':
            modelviewer.src = './glb_files/500ml container_terra.glb';
            break;
        case './glb_files/500ml container_trigger.glb':
            modelviewer.src = './glb_files/500ml container_terra.glb';
            break;
        case './glb_files/500ml container_trasagulla.glb':
            modelviewer.src = './glb_files/500ml container_terra.glb';
            break;
              // 500ml round container
        case './glb_files/logo_500ml round container.glb':
            modelviewer.src = './glb_files/500ml round_container_terra.glb';
            break;
        case './glb_files/500ml round container_t.glb':
            modelviewer.src = './glb_files/500ml round_container_terra.glb';
            break;
        case './glb_files/500ml round_container_trasagulla.glb':
            modelviewer.src = './glb_files/500ml round_container_terra.glb';
            break;
        case './glb_files/500ml round_container_trigger.glb':
            modelviewer.src = './glb_files/500ml round_container_terra.glb';
            break;
            // 500ml round container end
        case './glb_files/750ml round container_t.glb':
            modelviewer.src = './glb_files/750ml round container_trigger.glb';
            break;
        case './glb_files/logo_750ml round container.glb':
            modelviewer.src = './glb_files/750ml round container_trigger.glb';
            break;
        case './glb_files/750ml round container_tbiriyani.glb':
            modelviewer.src = './glb_files/750ml round container_trigger.glb';
            break;
        case './glb_files/750ml round container_thari.glb':
            modelviewer.src = './glb_files/750ml round container_trigger.glb';
            break;
        case './glb_files/logo_500ml rectangular container .glb':
            modelviewer.src = './glb_files/500ml rectangular_terra.glb';
            break;
        case './glb_files/500ml rectangular_t.glb':
            modelviewer.src = './glb_files/500ml rectangular_terra.glb';
            break;
        case './glb_files/500ml rectangular_tgokul.glb':
            modelviewer.src = './glb_files/500ml rectangular_terra.glb';
            break;

        // 650ml rectangular
        case './glb_files/650ml rectangular_t.glb':
            modelviewer.src = './glb_files/650ml rectangular_terra.glb';
            break;
        case './glb_files/logo_650ml rectangular container .glb':
            modelviewer.src = './glb_files/650ml rectangular_terra.glb';
            break;
        case './glb_files/650ml rectangular_tgokul.glb':
            modelviewer.src = './glb_files/650ml rectangular_terra.glb';
            break;

        case './glb_files/750ml rectangular_t.glb':
            modelviewer.src = './glb_files/750ml rectangular_terra.glb';
            break;
        case './glb_files/logo_750ml rectangular container .glb':
            modelviewer.src = './glb_files/750ml rectangular_terra.glb';
            break;
        case './glb_files/750ml rectangular_tgokul.glb':
            modelviewer.src = './glb_files/750ml rectangular_terra.glb';
            break;

        case './glb_files/250gms sweet_t.glb':
            modelviewer.src = './glb_files/250gms sweet_tbites.glb';
            break;
        case './glb_files/logo_250 gms sweet.glb':
            modelviewer.src = './glb_files/250gms sweet_tbites.glb';
            break;
        case './glb_files/250gms sweet_tnellai.glb':
            modelviewer.src = './glb_files/250gms sweet_tbites.glb';
            break;
        case './glb_files/250gms sweet_tcarrot.glb':
            modelviewer.src = './glb_files/250gms sweet_tbites.glb';
            break;
        // 250gms te
        case './glb_files/logo_250_gms_te_sb.glb':
            modelviewer.src = './glb_files/250_te_diwali.glb';
            break;
        case './glb_files/devi_250_gms_te_sb.glb':
            modelviewer.src = './glb_files/250_te_diwali.glb';
            break;

        case './glb_files/logo_500_gms_te_sb.glb':
            modelviewer.src = './glb_files/500_te_terra.glb';
            break;
        case './glb_files/devi_500_gms_te_sb.glb':
            modelviewer.src = './glb_files/500_te_terra.glb';
            break;

        case './glb_files/500gms sweet_t.glb':
            modelviewer.src = './glb_files/500gms sweet_t1.glb';
            break;
        case './glb_files/logo_500gms sweet box .glb':
            modelviewer.src = './glb_files/500gms sweet_t1.glb';
            break;
        case './glb_files/500gms sweet_t2.glb':
            modelviewer.src = './glb_files/500gms sweet_t1.glb';
            break;
        case './glb_files/500gms sweet_t3.glb':
            modelviewer.src = './glb_files/500gms sweet_t1.glb';
            break;
        
        case './glb_files/1000mlcontainer_t.glb':
            modelviewer.src = './glb_files/1000mlcontainer_terra.glb';
            break;
        case './glb_files/logo_1000 ml round.glb':
            modelviewer.src = './glb_files/1000mlcontainer_terra.glb';
            break;
        case './glb_files/1000mlcontainer_trigger.glb':
            modelviewer.src = './glb_files/1000mlcontainer_terra.glb';
            break;
        case './glb_files/1000mlcontainer_thari.glb':
            modelviewer.src = './glb_files/1000mlcontainer_terra.glb';
            break;
    }

});

textbtn3.addEventListener('click', function(){
       const get_model_src = modelviewer.src;

    switch(get_model_src){
        case './glb_files/logo_120 ml round.glb':
            modelviewer.src = './glb_files/120ml_round_terra_3.glb';;
            break;
        case './glb_files/120ml_round_terra_t.glb':
            modelviewer.src = './glb_files/120ml_round_terra_3.glb';;
            break;
        case './glb_files/120ml_round_terra_2.glb':
            modelviewer.src = './glb_files/120ml_round_terra_3.glb';;
            break;
        case './glb_files/120ml_round_terra_1.glb':
            modelviewer.src = './glb_files/120ml_round_terra_3.glb';;
            break;

        case './glb_files/250 ml round_t.glb':
            modelviewer.src = './glb_files/250 ml round_t2.glb';
            break;
        case './glb_files/logo_250 ml round.glb':
            modelviewer.src = './glb_files/250 ml round_t2.glb';
            break;
        case './glb_files/250 ml round_thalwa.glb':
            modelviewer.src = './glb_files/250 ml round_t2.glb';
            break;
        case './glb_files/250 ml round_terra.glb':
            modelviewer.src = './glb_files/250 ml round_t2.glb';
            break;
        case './glb_files/logo_250ml glass round.glb':
            modelviewer.src = './glb_files/250ml glass round_t.glb';
            break;
            
        case './glb_files/logo_300 ml round.glb':
            modelviewer.src = './glb_files/300ml_round_terra_3.glb';
            break;
        case './glb_files/300ml_round_t.glb':
            modelviewer.src = './glb_files/300ml_round_terra_3.glb';
            break;
        case './glb_files/300ml_round_terra_1.glb':
            modelviewer.src = './glb_files/300ml_round_terra_3.glb';
            break;
        case './glb_files/300ml_round_terra_2.glb':
            modelviewer.src = './glb_files/300ml_round_terra_3.glb';
            break;

        case './glb_files/500gms&450ml container_t.glb':
            modelviewer.src = './glb_files/500gms&450ml container_templecity.glb';
            break;
        case './glb_files/logo_500gms450ml container.glb':
            modelviewer.src = './glb_files/500gms&450ml container_templecity.glb';
            break;
        case './glb_files/500gms&450ml container_terra.glb':
            modelviewer.src = './glb_files/500gms&450ml container_templecity.glb';
            break;
        case './glb_files/500gms&450ml container_tsangeethas.glb':
            modelviewer.src = './glb_files/500gms&450ml container_templecity.glb';
            break;
        case './glb_files/500ml container_t.glb':
            modelviewer.src = './glb_files/500ml container_trasagulla.glb';
            break;
        case './glb_files/logo_500ml container.glb':
            modelviewer.src = './glb_files/500ml container_trasagulla.glb';
            break;
        case './glb_files/500ml container_trigger.glb':
            modelviewer.src = './glb_files/500ml container_trasagulla.glb';
            break;
        case './glb_files/500ml container_terra.glb':
            modelviewer.src = './glb_files/500ml container_trasagulla.glb';
            break;
             // 500ml round container
        case './glb_files/logo_500ml round container.glb':
            modelviewer.src = './glb_files/500ml round_container_trasagulla.glb';
            break;
        case './glb_files/500ml round container_t.glb':
            modelviewer.src = './glb_files/500ml round_container_trasagulla.glb';
            break;
        case './glb_files/500ml round_container_trigger.glb':
            modelviewer.src = './glb_files/500ml round_container_trasagulla.glb';
            break;
        case './glb_files/500ml round_container_terra.glb':
            modelviewer.src = './glb_files/500ml round_container_trasagulla.glb';
            break;
            // 500ml round container end
        case './glb_files/750ml round container_t.glb':
            modelviewer.src = './glb_files/750ml round container_thari.glb';
            break;
        case './glb_files/logo_750ml round container.glb':
            modelviewer.src = './glb_files/750ml round container_thari.glb';
            break;
        case './glb_files/750ml round container_tbiriyani.glb':
            modelviewer.src = './glb_files/750ml round container_thari.glb';
            break;
        case './glb_files/750ml round container_trigger.glb':
            modelviewer.src = './glb_files/750ml round container_thari.glb';
            break;
        case './glb_files/logo_500ml rectangular container .glb':
            modelviewer.src = './glb_files/500ml rectangular_t.glb';
            break;
        case './glb_files/logo_500ml rectangular container .glb':
            modelviewer.src = './glb_files/500ml rectangular_t.glb';
            break;
        case './glb_files/logo_650ml rectangular container .glb':
            modelviewer.src = './glb_files/650ml rectangular_t.glb';
            break;
        case './glb_files/logo_750ml rectangular container .glb':
            modelviewer.src = './glb_files/750ml rectangular_t.glb';
            break;
        case './glb_files/250gms sweet_t.glb':
            modelviewer.src = './glb_files/250gms sweet_tcarrot.glb';
            break;
        case './glb_files/logo_250 gms sweet.glb':
            modelviewer.src = './glb_files/250gms sweet_tcarrot.glb';
            break;
        case './glb_files/250gms sweet_tnellai.glb':
            modelviewer.src = './glb_files/250gms sweet_tcarrot.glb';
            break;
        case './glb_files/250gms sweet_tbites.glb':
            modelviewer.src = './glb_files/250gms sweet_tcarrot.glb';
            break;
        case './glb_files/logo_500gms sweet box .glb':
            modelviewer.src = './glb_files/500gms sweet_t3.glb';
            break;
        case './glb_files/500gms sweet_t.glb':
            modelviewer.src = './glb_files/500gms sweet_t3.glb';
            break;
        case './glb_files/500gms sweet_t1.glb':
            modelviewer.src = './glb_files/500gms sweet_t3.glb';
            break;
        case './glb_files/500gms sweet_t2.glb':
            modelviewer.src = './glb_files/500gms sweet_t3.glb';
            break;
        
        case './glb_files/logo_1000 ml round.glb':
            modelviewer.src = './glb_files/1000mlcontainer_thari.glb';
            break;
        case './glb_files/1000mlcontainer_t.glb':
            modelviewer.src = './glb_files/1000mlcontainer_thari.glb';
            break;
        case './glb_files/1000mlcontainer_terra.glb':
            modelviewer.src = './glb_files/1000mlcontainer_thari.glb';
            break;
        case './glb_files/1000mlcontainer_trigger.glb':
            modelviewer.src = './glb_files/1000mlcontainer_thari.glb';
            break;
    }
   
});


function switchAndChangeTexture(newModelSrc, newTextureSrc) {
    const currentModelSrc = modelviewer.src;
    // Switch the model
    modelviewer.src = newModelSrc;

    // Wait for the model to load before changing the texture
    modelviewer.addEventListener('load', function handleModelLoad() {
        // Remove the event listener to avoid multiple executions
        modelviewer.removeEventListener('load', handleModelLoad);
        // Change the texture once the model is loaded
        changeTexture(newTextureSrc);
    }, { once: true });
}


function changeTexture(image){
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
    fetch(image)
    .then(response => response.blob())
    .then(blob => reader.readAsDataURL(blob))
    .catch(error => console.error('Error loading image:', error));
}




// upload Texture Code
document.addEventListener("DOMContentLoaded", function () {
    const getTexture = document.getElementById('textureUploadContainer');
    const uploadBtn = document.getElementById('uploadBtnT');
    const viewer = document.getElementById("preview_model");
    
      
    uploadBtn.addEventListener('click', (e) => {

        if (username !== "" && username !== null) {
            const get_model_src = modelviewer.src;
        switch(get_model_src){
            case './glb_files/logo_120 ml round.glb':
                modelviewer.src = './glb_files/120ml_round_terra_t.glb';
                break;
            case './glb_files/logo_250 ml round.glb':
                modelviewer.src = './glb_files/250 ml round_t.glb'
                break;
            case './glb_files/logo_250ml glass round.glb':
                modelviewer.src = './glb_files/250ml glass round_t.glb'
                break;
            case './glb_files/logo_300 ml round.glb':
                modelviewer.src = './glb_files/300ml_round_t.glb'
                break;
            case './glb_files/logo_500gms450ml container.glb':
                modelviewer.src = './glb_files/500gms&450ml container_t.glb'
                break;
            case './glb_files/logo_500ml container.glb':
                modelviewer.src = './glb_files/500ml container_t.glb'
                break;
            case './glb_files/logo_500ml round container.glb':
                modelviewer.src = './glb_files/500ml round container_t.glb'
                break;
            case './glb_files/logo_750ml round container.glb':
                modelviewer.src = './glb_files/750ml round container_t.glb'
                break;
            case './glb_files/logo_500ml rectangular container .glb':
                modelviewer.src = './glb_files/500ml rectangular_t.glb'
                break;
            case './glb_files/logo_650ml rectangular container .glb':
                modelviewer.src = './glb_files/650ml rectangular_t.glb'
                break;
            case './glb_files/logo_750ml rectangular container .glb':
                modelviewer.src = './glb_files/750ml rectangular_t.glb'
                break;
            case './glb_files/logo_250 gms sweet.glb':
                modelviewer.src = './glb_files/250gms sweet_t.glb'
                break;
            case './glb_files/logo_250_gms_te_sb.glb':
                modelviewer.src = './glb_files/texture_250_gms_te_sb.glb'
                break;
            case './glb_files/logo_500_gms_te_sb.glb':
                modelviewer.src = './glb_files/texture_500_gms_te_sb.glb'
                break;
            case './glb_files/logo_500gms sweet box .glb':
                modelviewer.src = './glb_files/500gms sweet_t.glb'
                break;
            case './glb_files/logo_1000gms sweet box .glb':
                modelviewer.src = './glb_files/1000gms sweet_t.glb'
                break;
            case './glb_files/logo_1000 ml round.glb':
                modelviewer.src = './glb_files/1000mlcontainer_t.glb'
                break;
        }  
      e.preventDefault();
      getTexture.value = '';
      getTexture.click();
        }
    else{
        exportFunction()
    }
        
    });
  
    getTexture.addEventListener("change", function () {
      const file = this.files[0];
  
      if (!file) return;
  
      const reader = new FileReader();
      reader.addEventListener('load', async function () {
        const texture = await viewer.createTexture(reader.result);
  
        // Assuming 'Texture' is the name of the material you want to change
        const targetMaterialName = 'Texture';
  
        // Find the material by name
        const targetMaterial = viewer.model.materials.find(material => material.name === targetMaterialName);
  
        if (targetMaterial) {
          // Set the texture for baseColorTexture
          targetMaterial.pbrMetallicRoughness.baseColorTexture.setTexture(null);
      targetMaterial.setAlphaMode('MASK');
      targetMaterial.pbrMetallicRoughness.setBaseColorFactor("#fff"); // White color
          targetMaterial.pbrMetallicRoughness.baseColorTexture.setTexture(texture);
        } else {
          console.error(`Material with name '${targetMaterialName}' not found.`);
        }
      });
  
      reader.readAsDataURL(file);
    });

});


//******************************************** */ code for pattern change ***************************************************************/

// First Pattern
document.getElementById('patternbtn1').addEventListener('click', function (e) {
    // Prevent the default action of the anchor tag
 
    e.preventDefault();
    const get_model1 = modelviewer.src;
    switch(get_model1){
        case './glb_files/120ml_round_terra_t.glb':
            modelviewer.src = './glb_files/logo_120 ml round.glb'
            break;
        case './glb_files/120ml_round_terra_1.glb':
            modelviewer.src = './glb_files/logo_120 ml round.glb'
            break;
        case './glb_files/120ml_round_terra_2.glb':
            modelviewer.src = './glb_files/logo_120 ml round.glb'
            break;
        case './glb_files/120ml_round_terra_3.glb':
            modelviewer.src = './glb_files/logo_120 ml round.glb'
            break;

        case './glb_files/250 ml round_t.glb':
            modelviewer.src = './glb_files/logo_250 ml round.glb'
            break;
        case './glb_files/250 ml round_terra.glb':
            modelviewer.src = './glb_files/logo_250 ml round.glb';
            break;
        case './glb_files/250 ml round_thalwa.glb':
            modelviewer.src = './glb_files/logo_250 ml round.glb';
            break;
        case './glb_files/250 ml round_t2.glb':
            modelviewer.src = './glb_files/logo_250 ml round.glb';
            break;

        case './glb_files/250ml glass round_t.glb':
            modelviewer.src = './glb_files/logo_250ml glass round.glb'
            break;

        case './glb_files/300ml_round_t.glb':
            modelviewer.src = './glb_files/logo_300 ml round.glb'
            break;
        case './glb_files/300ml_round_terra_1.glb':
            modelviewer.src = './glb_files/logo_300 ml round.glb'
            break;
        case './glb_files/300ml_round_terra_2.glb':
            modelviewer.src = './glb_files/logo_300 ml round.glb'
            break;
        case './glb_files/300ml_round_terra_3.glb':
            modelviewer.src = './glb_files/logo_300 ml round.glb'
            break;

        case './glb_files/500gms&450ml container_t.glb':
            modelviewer.src = './glb_files/logo_500gms450ml container.glb'
            break;
        case './glb_files/500gms&450ml container_templecity.glb':
            modelviewer.src = './glb_files/logo_500gms450ml container.glb'
            break;
        case './glb_files/500gms&450ml container_terra.glb':
            modelviewer.src = './glb_files/logo_500gms450ml container.glb'
            break;
        case './glb_files/500gms&450ml container_tsangeethas.glb':
            modelviewer.src = './glb_files/logo_500gms450ml container.glb'
            break;


        case './glb_files/500ml container_t.glb':
            modelviewer.src = './glb_files/logo_500ml container.glb'
            break;
        case './glb_files/500ml container_terra.glb':
            modelviewer.src = './glb_files/logo_500ml container.glb';
            break;
        case './glb_files/500ml container_trasagulla.glb':
            modelviewer.src = './glb_files/logo_500ml container.glb';
            break;
        case './glb_files/500ml container_trigger.glb':
            modelviewer.src = './glb_files/logo_500ml container.glb';
            break;

        case './glb_files/500ml round container_t.glb':
            modelviewer.src = './glb_files/logo_500ml round container.glb'
            break;
        case './glb_files/500ml round_container_terra.glb':
            modelviewer.src = './glb_files/logo_500ml round container.glb'
            break;
        case './glb_files/500ml round_container_trasagulla.glb':
            modelviewer.src = './glb_files/logo_500ml round container.glb'
            break;
        case './glb_files/500ml round_container_trigger.glb':
            modelviewer.src = './glb_files/logo_500ml round container.glb'
            break;

        case './glb_files/750ml round container_t.glb':
            modelviewer.src = './glb_files/logo_750ml round container.glb'
            break;
        case './glb_files/750ml round container_tbiriyani.glb':
            modelviewer.src = './glb_files/logo_750ml round container.glb'
            break;
        case './glb_files/750ml round container_thari.glb':
            modelviewer.src = './glb_files/logo_750ml round container.glb'
            break;
        case './glb_files/750ml round container_trigger.glb':
            modelviewer.src = './glb_files/logo_750ml round container.glb'
            break;

        case './glb_files/500ml rectangular_t.glb':
            modelviewer.src = './glb_files/logo_500ml rectangular container .glb'
            break;

        case './glb_files/500ml rectangular_tgokul.glb':
            modelviewer.src = './glb_files/logo_500ml rectangular container .glb';
            break;
        case './glb_files/500ml rectangular_terra.glb':
            modelviewer.src = './glb_files/logo_500ml rectangular container .glb';
            break;

        case './glb_files/650ml rectangular_t.glb':
            modelviewer.src = './glb_files/logo_650ml rectangular container .glb'
            break;
        case './glb_files/650ml rectangular_tgokul.glb':
            modelviewer.src = './glb_files/logo_650ml rectangular container .glb';
            break;
        case './glb_files/650ml rectangular_terra.glb':
            modelviewer.src = './glb_files/logo_650ml rectangular container .glb';
            break;

        case './glb_files/750ml rectangular_t.glb':
            modelviewer.src = './glb_files/logo_750ml rectangular container .glb'
            break;
        case './glb_files/750ml rectangular_tgokul.glb':
            modelviewer.src = './glb_files/logo_750ml rectangular container .glb';
            break;
        case './glb_files/750ml rectangular_terra.glb':
            modelviewer.src = './glb_files/logo_750ml rectangular container .glb';
            break;

        case './glb_files/250gms sweet_t.glb':
            modelviewer.src = './glb_files/logo_250 gms sweet.glb'
            break;
        case './glb_files/250gms sweet_tbites.glb':
            modelviewer.src = './glb_files/logo_250 gms sweet.glb'
            break;
        case './glb_files/250gms sweet_tcarrot.glb':
            modelviewer.src = './glb_files/logo_250 gms sweet.glb'
            break;
        case './glb_files/250gms sweet_tnellai.glb':
            modelviewer.src = './glb_files/logo_250 gms sweet.glb'
            break;
       
        case './glb_files/texture_250_gms_te_sb.glb':
            modelviewer.src = './glb_files/logo_250_gms_te_sb.glb'
            break;
        case './glb_files/devi_250_gms_te_sb.glb':
            modelviewer.src = './glb_files/logo_250_gms_te_sb.glb'
            break;
        case './glb_files/250_te_diwali.glb':
            modelviewer.src = './glb_files/logo_250_gms_te_sb.glb'
            break;
        
        case './glb_files/texture_500_gms_te_sb.glb':
            modelviewer.src = './glb_files/logo_500_gms_te_sb.glb'
            break;
        case './glb_files/devi_500_gms_te_sb.glb':
            modelviewer.src = './glb_files/logo_500_gms_te_sb.glb'
            break;
        case './glb_files/500_te_terra.glb':
            modelviewer.src = './glb_files/logo_500_gms_te_sb.glb'
            break;

        case './glb_files/500gms sweet_t.glb':
            modelviewer.src = './glb_files/logo_500gms sweet box .glb'
            break;
        case './glb_files/500gms sweet_t1.glb':
            modelviewer.src = './glb_files/logo_500gms sweet box .glb'
            break;
        case './glb_files/500gms sweet_t2.glb':
            modelviewer.src = './glb_files/logo_500gms sweet box .glb'
            break;
        case './glb_files/500gms sweet_t3.glb':
            modelviewer.src = './glb_files/logo_500gms sweet box .glb'
            break;

        case './glb_files/1000gms sweet_t.glb':
            modelviewer.src = './glb_files/logo_1000gms sweet box .glb'
            break;

        case './glb_files/1000gms sweet_inipps.glb':
            modelviewer.src = './glb_files/logo_1000gms sweet box .glb'
            break;

        case './glb_files/1000mlcontainer_t.glb':
            modelviewer.src = './glb_files/logo_1000 ml round.glb'
            break;
        case './glb_files/1000mlcontainer_terra.glb':
            modelviewer.src = './glb_files/logo_1000 ml round.glb'
            break;
        case './glb_files/1000mlcontainer_trigger.glb':
            modelviewer.src = './glb_files/logo_1000 ml round.glb'
            break;
        case './glb_files/1000mlcontainer_thari.glb':
            modelviewer.src = './glb_files/logo_1000 ml round.glb'
            break;
    }

    // Access the img element within the anchor tag

        
        var imgElement1 = this.querySelector('.texture1 img');
    
        // Get the path of the src attribute
        var imgSrcPath1 = imgElement1.src.replace(window.location.origin + '/' + window.location.pathname.split('/')[1] + '/', '');
        // imgSrcPath1 = '.'+imgSrcPath1;
        console.log(imgSrcPath1);
        pattern_img1 = imgSrcPath1;
        // alert(pattern_img1);
        const viewer = document.getElementById("preview_model");
        const reader = new FileReader();
    
        reader.addEventListener('load', async function () {
            const texture = await viewer.createTexture(reader.result);
    
            const targetMaterialName = 'Bottom';
    
            const targetMaterial = viewer.model.materials.find(material => material.name === targetMaterialName);
            targetMaterial.setAlphaMode('OPAQUE');

            targetMaterial.pbrMetallicRoughness.setBaseColorFactor([1, 1, 1, 1]); // White color
            // targetMaterial.pbrMetallicRoughness.setRoughnessFactor(0.5); // Adjust roughness value
            // targetMaterial.pbrMetallicRoughness.setMetallicFactor(0.2);
            if (targetMaterial) {
            targetMaterial.pbrMetallicRoughness.baseColorTexture.setTexture(texture);
            } else {
            console.error(`Material with name '${targetMaterialName}' not found.`);
            }
        });
    
    // Read the image file using FileReader
        fetch(pattern_img1)
        .then(response => response.blob())
        .then(blob => reader.readAsDataURL(blob))
        .catch(error => console.error('Error loading image:', error));
  

});


// Second Pattern
document.getElementById('patternbtn2').addEventListener('click', function (e) {
    // Prevent the default action of the anchor tag
    e.preventDefault();

    const get_model1 = modelviewer.src;
    switch(get_model1){
        case './glb_files/120ml_round_terra_t.glb':
            modelviewer.src = './glb_files/logo_120 ml round.glb'
            break;
        case './glb_files/120ml_round_terra_1.glb':
            modelviewer.src = './glb_files/logo_120 ml round.glb'
            break;
        case './glb_files/120ml_round_terra_2.glb':
            modelviewer.src = './glb_files/logo_120 ml round.glb'
            break;
        case './glb_files/120ml_round_terra_3.glb':
            modelviewer.src = './glb_files/logo_120 ml round.glb'
            break;

        case './glb_files/250 ml round_t.glb':
            modelviewer.src = './glb_files/logo_250 ml round.glb'
            break;
        case './glb_files/250 ml round_terra.glb':
            modelviewer.src = './glb_files/logo_250 ml round.glb';
            break;
        case './glb_files/250 ml round_thalwa.glb':
            modelviewer.src = './glb_files/logo_250 ml round.glb';
            break;
        case './glb_files/250 ml round_t2.glb':
            modelviewer.src = './glb_files/logo_250 ml round.glb';
            break;

        case './glb_files/250ml glass round_t.glb':
            modelviewer.src = './glb_files/logo_250ml glass round.glb'
            break;

        case './glb_files/300ml_round_t.glb':
            modelviewer.src = './glb_files/logo_300 ml round.glb'
            break;
        case './glb_files/300ml_round_terra_1.glb':
            modelviewer.src = './glb_files/logo_300 ml round.glb'
            break;
        case './glb_files/300ml_round_terra_2.glb':
            modelviewer.src = './glb_files/logo_300 ml round.glb'
            break;
        case './glb_files/300ml_round_terra_3.glb':
            modelviewer.src = './glb_files/logo_300 ml round.glb'
            break;

        case './glb_files/500gms&450ml container_t.glb':
            modelviewer.src = './glb_files/logo_500gms450ml container.glb'
            break;
        case './glb_files/500gms&450ml container_templecity.glb':
            modelviewer.src = './glb_files/logo_500gms450ml container.glb'
            break;
        case './glb_files/500gms&450ml container_terra.glb':
            modelviewer.src = './glb_files/logo_500gms450ml container.glb'
            break;
        case './glb_files/500gms&450ml container_tsangeethas.glb':
            modelviewer.src = './glb_files/logo_500gms450ml container.glb'
            break;


        case './glb_files/500ml container_t.glb':
            modelviewer.src = './glb_files/logo_500ml container.glb'
            break;
        case './glb_files/500ml container_terra.glb':
            modelviewer.src = './glb_files/logo_500ml container.glb';
            break;
        case './glb_files/500ml container_trasagulla.glb':
            modelviewer.src = './glb_files/logo_500ml container.glb';
            break;
        case './glb_files/500ml container_trigger.glb':
            modelviewer.src = './glb_files/logo_500ml container.glb';
            break;

        case './glb_files/500ml round container_t.glb':
            modelviewer.src = './glb_files/logo_500ml round container.glb'
            break;
        case './glb_files/500ml round_container_terra.glb':
            modelviewer.src = './glb_files/logo_500ml round container.glb'
            break;
        case './glb_files/500ml round_container_trasagulla.glb':
            modelviewer.src = './glb_files/logo_500ml round container.glb'
            break;
        case './glb_files/500ml round_container_trigger.glb':
            modelviewer.src = './glb_files/logo_500ml round container.glb'
            break;

        case './glb_files/750ml round container_t.glb':
            modelviewer.src = './glb_files/logo_750ml round container.glb'
            break;
        case './glb_files/750ml round container_tbiriyani.glb':
            modelviewer.src = './glb_files/logo_750ml round container.glb'
            break;
        case './glb_files/750ml round container_thari.glb':
            modelviewer.src = './glb_files/logo_750ml round container.glb'
            break;
        case './glb_files/750ml round container_trigger.glb':
            modelviewer.src = './glb_files/logo_750ml round container.glb'
            break;

        case './glb_files/500ml rectangular_t.glb':
            modelviewer.src = './glb_files/logo_500ml rectangular container .glb'
            break;

        case './glb_files/500ml rectangular_tgokul.glb':
            modelviewer.src = './glb_files/logo_500ml rectangular container .glb';
            break;

        case './glb_files/500ml rectangular_terra.glb':
            modelviewer.src = './glb_files/logo_500ml rectangular container .glb';
            break;

        case './glb_files/650ml rectangular_t.glb':
            modelviewer.src = './glb_files/logo_650ml rectangular container .glb'
            break;
        case './glb_files/650ml rectangular_tgokul.glb':
            modelviewer.src = './glb_files/logo_650ml rectangular container .glb';
            break;
        case './glb_files/650ml rectangular_terra.glb':
            modelviewer.src = './glb_files/logo_650ml rectangular container .glb';
            break;

        case './glb_files/750ml rectangular_t.glb':
            modelviewer.src = './glb_files/logo_750ml rectangular container .glb'
            break;
        case './glb_files/750ml rectangular_tgokul.glb':
            modelviewer.src = './glb_files/logo_750ml rectangular container .glb';
            break;
        case './glb_files/750ml rectangular_terra.glb':
            modelviewer.src = './glb_files/logo_750ml rectangular container .glb';
            break;

        case './glb_files/250gms sweet_t.glb':
            modelviewer.src = './glb_files/logo_250 gms sweet.glb'
            break;
        case './glb_files/250gms sweet_tbites.glb':
            modelviewer.src = './glb_files/logo_250 gms sweet.glb'
            break;
        case './glb_files/250gms sweet_tcarrot.glb':
            modelviewer.src = './glb_files/logo_250 gms sweet.glb'
            break;
        case './glb_files/250gms sweet_tnellai.glb':
            modelviewer.src = './glb_files/logo_250 gms sweet.glb'
            break;

        case './glb_files/texture_250_gms_te_sb.glb':
            modelviewer.src = './glb_files/logo_250_gms_te_sb.glb'
            break;
        case './glb_files/devi_250_gms_te_sb.glb':
            modelviewer.src = './glb_files/logo_250_gms_te_sb.glb'
            break;
        case './glb_files/250_te_diwali.glb':
            modelviewer.src = './glb_files/logo_250_gms_te_sb.glb'
            break;

        case './glb_files/texture_500_gms_te_sb.glb':
            modelviewer.src = './glb_files/logo_500_gms_te_sb.glb'
            break;
        case './glb_files/devi_500_gms_te_sb.glb':
            modelviewer.src = './glb_files/logo_500_gms_te_sb.glb'
            break;
        case './glb_files/500_te_terra.glb':
            modelviewer.src = './glb_files/logo_500_gms_te_sb.glb'
            break;

        case './glb_files/500gms sweet_t.glb':
            modelviewer.src = './glb_files/logo_500gms sweet box .glb'
            break;
        case './glb_files/500gms sweet_t1.glb':
            modelviewer.src = './glb_files/logo_500gms sweet box .glb'
            break;
        case './glb_files/500gms sweet_t2.glb':
            modelviewer.src = './glb_files/logo_500gms sweet box .glb'
            break;
        case './glb_files/500gms sweet_t3.glb':
            modelviewer.src = './glb_files/logo_500gms sweet box .glb'
            break;

        case './glb_files/1000gms sweet_t.glb':
            modelviewer.src = './glb_files/logo_1000gms sweet box .glb'
            break;

        case './glb_files/1000gms sweet_inipps.glb':
            modelviewer.src = './glb_files/logo_1000gms sweet box .glb'
            break;

        case './glb_files/1000mlcontainer_t.glb':
            modelviewer.src = './glb_files/logo_1000 ml round.glb'
            break;
        case './glb_files/1000mlcontainer_terra.glb':
            modelviewer.src = './glb_files/logo_1000 ml round.glb'
            break;
        case './glb_files/1000mlcontainer_trigger.glb':
            modelviewer.src = './glb_files/logo_1000 ml round.glb'
            break;
        case './glb_files/1000mlcontainer_thari.glb':
            modelviewer.src = './glb_files/logo_1000 ml round.glb'
            break;
    }
    // Access the img element within the anchor tag
    var imgElement2 = this.querySelector('.texture2 img');

    // Get the path of the src attribute
    var imgSrcPath2 = imgElement2.src.replace(window.location.origin + '/' + window.location.pathname.split('/')[1] + '/', '');
    // imgSrcPath2 = '.'+imgSrcPath2;
    pattern_img2 = imgSrcPath2;
    

    const viewer = document.getElementById("preview_model");
    const reader = new FileReader();

    reader.addEventListener('load', async function () {
        const texture = await viewer.createTexture(reader.result);

        const targetMaterialName = 'Bottom';
        const targetMaterial = viewer.model.materials.find(material => material.name === targetMaterialName);
        targetMaterial.setAlphaMode('OPAQUE');
        targetMaterial.pbrMetallicRoughness.setBaseColorFactor([1, 1, 1, 1]); // White color
        targetMaterial.pbrMetallicRoughness.setRoughnessFactor(0.5); // Adjust roughness value
        targetMaterial.pbrMetallicRoughness.setMetallicFactor(0.2);

        if (targetMaterial) {
        targetMaterial.pbrMetallicRoughness.baseColorTexture.setTexture(texture);
        } else {
        console.error(`Material with name '${targetMaterialName}' not found.`);
        }
    });

// Read the image file using FileReader
    fetch(pattern_img2)
    .then(response => response.blob())
    .then(blob => reader.readAsDataURL(blob))
    .catch(error => console.error('Error loading image:', error));
});


// Third Pattern
document.getElementById('patternbtn3').addEventListener('click', function (e) {
    // Prevent the default action of the anchor tag
    e.preventDefault();

    const get_model1 = modelviewer.src;
    switch(get_model1){
        case './glb_files/120ml_round_terra_t.glb':
            modelviewer.src = './glb_files/logo_120 ml round.glb'
            break;
        case './glb_files/120ml_round_terra_1.glb':
            modelviewer.src = './glb_files/logo_120 ml round.glb'
            break;
        case './glb_files/120ml_round_terra_2.glb':
            modelviewer.src = './glb_files/logo_120 ml round.glb'
            break;
        case './glb_files/120ml_round_terra_3.glb':
            modelviewer.src = './glb_files/logo_120 ml round.glb'
            break;

        case './glb_files/250 ml round_t.glb':
            modelviewer.src = './glb_files/logo_250 ml round.glb'
            break;
        case './glb_files/250 ml round_terra.glb':
            modelviewer.src = './glb_files/logo_250 ml round.glb';
            break;
        case './glb_files/250 ml round_thalwa.glb':
            modelviewer.src = './glb_files/logo_250 ml round.glb';
            break;
        case './glb_files/250 ml round_t2.glb':
            modelviewer.src = './glb_files/logo_250 ml round.glb';
            break;

        case './glb_files/250ml glass round_t.glb':
            modelviewer.src = './glb_files/logo_250ml glass round.glb'
            break;

        case './glb_files/300ml_round_t.glb':
            modelviewer.src = './glb_files/logo_300 ml round.glb'
            break;
        case './glb_files/300ml_round_terra_1.glb':
            modelviewer.src = './glb_files/logo_300 ml round.glb'
            break;
        case './glb_files/300ml_round_terra_2.glb':
            modelviewer.src = './glb_files/logo_300 ml round.glb'
            break;
        case './glb_files/300ml_round_terra_3.glb':
            modelviewer.src = './glb_files/logo_300 ml round.glb'
            break;

        case './glb_files/500gms&450ml container_t.glb':
            modelviewer.src = './glb_files/logo_500gms450ml container.glb'
            break;
        case './glb_files/500gms&450ml container_templecity.glb':
            modelviewer.src = './glb_files/logo_500gms450ml container.glb'
            break;
        case './glb_files/500gms&450ml container_terra.glb':
            modelviewer.src = './glb_files/logo_500gms450ml container.glb'
            break;
        case './glb_files/500gms&450ml container_tsangeethas.glb':
            modelviewer.src = './glb_files/logo_500gms450ml container.glb'
            break;


        case './glb_files/500ml container_t.glb':
            modelviewer.src = './glb_files/logo_500ml container.glb'
            break;
        case './glb_files/500ml container_terra.glb':
            modelviewer.src = './glb_files/logo_500ml container.glb';
            break;
        case './glb_files/500ml container_trasagulla.glb':
            modelviewer.src = './glb_files/logo_500ml container.glb';
            break;
        case './glb_files/500ml container_trigger.glb':
            modelviewer.src = './glb_files/logo_500ml container.glb';
            break;

        case './glb_files/500ml round container_t.glb':
            modelviewer.src = './glb_files/logo_500ml round container.glb'
            break;
        case './glb_files/500ml round_container_terra.glb':
            modelviewer.src = './glb_files/logo_500ml round container.glb'
            break;
        case './glb_files/500ml round_container_trasagulla.glb':
            modelviewer.src = './glb_files/logo_500ml round container.glb'
            break;
        case './glb_files/500ml round_container_trigger.glb':
            modelviewer.src = './glb_files/logo_500ml round container.glb'
            break;

        case './glb_files/750ml round container_t.glb':
            modelviewer.src = './glb_files/logo_750ml round container.glb'
            break;
        case './glb_files/750ml round container_tbiriyani.glb':
            modelviewer.src = './glb_files/logo_750ml round container.glb'
            break;
        case './glb_files/750ml round container_thari.glb':
            modelviewer.src = './glb_files/logo_750ml round container.glb'
            break;
        case './glb_files/750ml round container_trigger.glb':
            modelviewer.src = './glb_files/logo_750ml round container.glb'
            break;

        case './glb_files/500ml rectangular_t.glb':
            modelviewer.src = './glb_files/logo_500ml rectangular container .glb'
            break;

        case './glb_files/500ml rectangular_tgokul.glb':
            modelviewer.src = './glb_files/logo_500ml rectangular container .glb';
            break;

        case './glb_files/500ml rectangular_terra.glb':
            modelviewer.src = './glb_files/logo_500ml rectangular container .glb';
            break;

        case './glb_files/650ml rectangular_t.glb':
            modelviewer.src = './glb_files/logo_650ml rectangular container .glb'
            break;
        case './glb_files/650ml rectangular_tgokul.glb':
            modelviewer.src = './glb_files/logo_650ml rectangular container .glb';
            break;
        case './glb_files/650ml rectangular_terra.glb':
            modelviewer.src = './glb_files/logo_650ml rectangular container .glb';
            break;

        case './glb_files/750ml rectangular_t.glb':
            modelviewer.src = './glb_files/logo_750ml rectangular container .glb'
            break;
        case './glb_files/750ml rectangular_tgokul.glb':
            modelviewer.src = './glb_files/logo_750ml rectangular container .glb';
            break;
        case './glb_files/750ml rectangular_terra.glb':
            modelviewer.src = './glb_files/logo_750ml rectangular container .glb';
            break;

        case './glb_files/250gms sweet_t.glb':
            modelviewer.src = './glb_files/logo_250 gms sweet.glb'
            break;
        case './glb_files/250gms sweet_tbites.glb':
            modelviewer.src = './glb_files/logo_250 gms sweet.glb'
            break;
        case './glb_files/250gms sweet_tcarrot.glb':
            modelviewer.src = './glb_files/logo_250 gms sweet.glb'
            break;
        case './glb_files/250gms sweet_tnellai.glb':
            modelviewer.src = './glb_files/logo_250 gms sweet.glb'
            break;

        case './glb_files/texture_250_gms_te_sb.glb':
            modelviewer.src = './glb_files/logo_250_gms_te_sb.glb'
            break;
        case './glb_files/devi_250_gms_te_sb.glb':
            modelviewer.src = './glb_files/logo_250_gms_te_sb.glb'
            break;
        case './glb_files/250_te_diwali.glb':
            modelviewer.src = './glb_files/logo_250_gms_te_sb.glb'
            break;

        case './glb_files/texture_500_gms_te_sb.glb':
            modelviewer.src = './glb_files/logo_500_gms_te_sb.glb'
            break;
        case './glb_files/devi_500_gms_te_sb.glb':
            modelviewer.src = './glb_files/logo_500_gms_te_sb.glb'
            break;
        case './glb_files/500_te_terra.glb':
            modelviewer.src = './glb_files/logo_500_gms_te_sb.glb'
            break;

        case './glb_files/500gms sweet_t.glb':
            modelviewer.src = './glb_files/logo_500gms sweet box .glb'
            break;
        case './glb_files/500gms sweet_t1.glb':
            modelviewer.src = './glb_files/logo_500gms sweet box .glb'
            break;
        case './glb_files/500gms sweet_t2.glb':
            modelviewer.src = './glb_files/logo_500gms sweet box .glb'
            break;
        case './glb_files/500gms sweet_t3.glb':
            modelviewer.src = './glb_files/logo_500gms sweet box .glb'
            break;

        case './glb_files/1000gms sweet_t.glb':
            modelviewer.src = './glb_files/logo_1000gms sweet box .glb'
            break;

        case './glb_files/1000gms sweet_inipps.glb':
            modelviewer.src = './glb_files/logo_1000gms sweet box .glb'
            break;

        case './glb_files/1000mlcontainer_t.glb':
            modelviewer.src = './glb_files/logo_1000 ml round.glb'
            break;
        case './glb_files/1000mlcontainer_terra.glb':
            modelviewer.src = './glb_files/logo_1000 ml round.glb'
            break;
        case './glb_files/1000mlcontainer_trigger.glb':
            modelviewer.src = './glb_files/logo_1000 ml round.glb'
            break;
        case './glb_files/1000mlcontainer_thari.glb':
            modelviewer.src = './glb_files/logo_1000 ml round.glb'
            break;
    }
    // Access the img element within the anchor tag
    var imgElement3 = this.querySelector('.texture3 img');

    // Get the path of the src attribute
    var imgSrcPath3 = imgElement3.src.replace(window.location.origin + '/' + window.location.pathname.split('/')[1] + '/', '');
    // imgSrcPath3 = '.'+imgSrcPath3;
    pattern_img3 = imgSrcPath3
    
    
    const viewer = document.getElementById("preview_model");
    const reader = new FileReader();

    reader.addEventListener('load', async function () {
        const texture = await viewer.createTexture(reader.result);

        const targetMaterialName = 'Bottom';
        const targetMaterial = viewer.model.materials.find(material => material.name === targetMaterialName);
        targetMaterial.setAlphaMode('OPAQUE');
        targetMaterial.pbrMetallicRoughness.setBaseColorFactor([1, 1, 1, 1]); // White color
        targetMaterial.pbrMetallicRoughness.setRoughnessFactor(0.5); // Adjust roughness value
        targetMaterial.pbrMetallicRoughness.setMetallicFactor(0.2);
        if (targetMaterial) {
        targetMaterial.pbrMetallicRoughness.baseColorTexture.setTexture(texture);
        
        } else {
        console.error(`Material with name '${targetMaterialName}' not found.`);
        }
    });

// Read the image file using FileReader
    fetch(pattern_img3)
    .then(response => response.blob())
    .then(blob => reader.readAsDataURL(blob))
    .catch(error => console.error('Error loading image:', error));
});






document.addEventListener("DOMContentLoaded", function(){
    document.getElementById('topColorInput').value = "#ff0000";
  });
  document.addEventListener("DOMContentLoaded", function () {
    const colorInput = document.getElementById("topColorInput");
    const colorDisplay = document.getElementById("colorDisplay");

    // Set the initial color and update the display
    colorInput.value = "#ff0000";
    colorDisplay.value = "#ff0000";

    // Update the display when the color is changed
    colorInput.addEventListener("input", function () {
      colorDisplay.value = colorInput.value;
      const modelViewerColor = document.querySelector('#preview_model');
        // Check if the model has at least two materials
        if (modelViewerColor.model.materials.length >= 2) {
            // Specify the material name you want to change
            const targetMaterialName = 'Top';

            // Find the material by name
            const targetMaterial = modelViewerColor.model.materials.find(material => material.name === targetMaterialName);
                  targetMaterial.pbrMetallicRoughness.baseColorTexture.setTexture(null);

            if (targetMaterial) {
            // Change the base color to a new value


                targetMaterial.pbrMetallicRoughness.baseColorTexture.setTexture(null);

                targetMaterial.setAlphaMode('OPAQUE');
                targetMaterial.pbrMetallicRoughness.setBaseColorFactor([1, 1, 1, 1]); 
                targetMaterial.pbrMetallicRoughness.setBaseColorFactor(colorInput.value); // White color
                targetMaterial.pbrMetallicRoughness.setRoughnessFactor(0.5); // Adjust roughness value
                targetMaterial.pbrMetallicRoughness.setMetallicFactor(0.2);

            } else {
                console.error(`Material with name '${targetMaterialName}' not found.`);
            }

            const materialTexture = 'TopTexture';

            
            
            const textureMaterial  = modelViewerColor.model.materials.find(material => material.name === materialTexture);

            if (textureMaterial.pbrMetallicRoughness.baseColorTexture.texture) {

            }
            else{
                if (textureMaterial){
                    textureMaterial.pbrMetallicRoughness.baseColorTexture.setTexture(null);
                    textureMaterial.setAlphaMode('OPAQUE');
                    textureMaterial.pbrMetallicRoughness.setBaseColorFactor([1, 1, 1, 1]); 
                    textureMaterial.pbrMetallicRoughness.setBaseColorFactor(colorInput.value); // White color
                    textureMaterial.pbrMetallicRoughness.setRoughnessFactor(0.5); // Adjust roughness value
                    textureMaterial.pbrMetallicRoughness.setMetallicFactor(0.2);
                
                }
            }
        }
    });
  });





document.addEventListener("DOMContentLoaded", function(){
    document.getElementById('topColorInput2').value = "#ff0000";
  });
  document.addEventListener("DOMContentLoaded", function () {
    const colorInput = document.getElementById("topColorInput2");
    const colorDisplay = document.getElementById("colorDisplay2");

    // Set the initial color and update the display
    colorInput.value = "#ff0000";
    colorDisplay.value = "#ff0000";

    // Update the display when the color is changed
    colorInput.addEventListener("input", function () {
      colorDisplay.value = colorInput.value;
      const modelViewerColor = document.querySelector('#preview_model');
        // Check if the model has at least two materials
        if (modelViewerColor.model.materials.length >= 2) {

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
                   textureMaterial4.pbrMetallicRoughness.setBaseColorFactor(colorInput.value); 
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
                   textureMaterial3.pbrMetallicRoughness.setBaseColorFactor(colorInput.value); 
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
                   textureMaterial2.pbrMetallicRoughness.setBaseColorFactor(colorInput.value); 
                   textureMaterial2.pbrMetallicRoughness.setRoughnessFactor(0.5); // Adjust roughness value
                   textureMaterial2.pbrMetallicRoughness.setMetallicFactor(0.2);
               
               }
               }
             }
        }
    }
    });
  });


  const model_container = document.querySelector("#model_btn_container a");
  const edit_container = document.querySelector('#edit_btn_container a');
  const background_container = document.querySelector('#background_btn_container a');

  model_container.addEventListener('click', ()=>{
    const get_texts = document.querySelector("#model_btn_container a");
    get_texts.style.color = '#fbba00';
    const other1 = document.querySelector('#edit_btn_container a');
    other1.style.color = '#000';
    const other2 = document.querySelector('#background_btn_container a');
    other2.style.color = '#000';
  });
  
  edit_container.addEventListener('click', ()=>{
      const get_texts = document.querySelector("#edit_btn_container a");
      get_texts.style.color = '#fbba00';
      const other1 = document.querySelector('#model_btn_container a');
    other1.style.color = '#000';
    const other2 = document.querySelector('#background_btn_container a');
    other2.style.color = '#000';
  });

  background_container.addEventListener('click', ()=>{
      const get_texts = document.querySelector("#background_btn_container a");
      get_texts.style.color = '#fbba00';
      const other1 = document.querySelector('#model_btn_container a');
    other1.style.color = '#000';
    const other2 = document.querySelector('#edit_btn_container a');
    other2.style.color = '#000';
  });

  document.addEventListener("DOMContentLoaded", function(){
    const gettexts12 = document.querySelector('#model_btn_container a');
    gettexts12.style.color = '#fbba00';

    
    if (modelviewer.src.endsWith('glb_files/logo_250ml glass round.glb')){
        image1.parentElement.parentElement.style.display = 'none';
        image2.parentElement.parentElement.style.display = 'none';
        image3.parentElement.parentElement.style.display = 'none';
    }
    
  });

  function changeModel(){
    const get_current = modelviewer.src;
    switch(true){
        case get_current.endsWith('glb_files/120ml_round_terra_t.glb'):
            modelviewer.src = './glb_files/logo_120 ml round.glb';
            break;
        case get_current.endsWith('glb_files/120ml_round_terra_1.glb'):
            modelviewer.src = './glb_files/logo_120 ml round.glb';
            break;
        case get_current.endsWith('glb_files/120ml_round_terra_2.glb'):
            modelviewer.src = './glb_files/logo_120 ml round.glb';
            break;
        case get_current.endsWith('glb_files/120ml_round_terra_3.glb'):
            modelviewer.src = './glb_files/logo_120 ml round.glb';
            break;

        case get_current.endsWith('glb_files/250 ml round_t.glb'):
            modelviewer.src = './glb_files/logo_250 ml round.glb';
            break;
        case get_current.endsWith('glb_files/250 ml round_thalwa.glb'):
            modelviewer.src = './glb_files/logo_250 ml round.glb';
            break;
        case get_current.endsWith('glb_files/250 ml round_terra.glb'):
            modelviewer.src = './glb_files/logo_250 ml round.glb';
            break;
        case get_current.endsWith('glb_files/250 ml round_t2.glb'):
            modelviewer.src = './glb_files/logo_250 ml round.glb';
            break;

        case get_current.endsWith('glb_files/250ml glass round_t.glb'):
            modelviewer.src = './glb_files/logo_250ml glass round.glb';
            break;

        case get_current.endsWith('glb_files/300ml_round_t.glb'):
            modelviewer.src = './glb_files/logo_300 ml round.glb';
            break;
        case get_current.endsWith('glb_files/300ml_round_terra_1.glb'):
            modelviewer.src = './glb_files/logo_300 ml round.glb';
            break;
        case get_current.endsWith('glb_files/300ml_round_terra_2.glb'):
            modelviewer.src = './glb_files/logo_300 ml round.glb';
            break;
        case get_current.endsWith('glb_files/300ml_round_terra_3.glb'):
            modelviewer.src = './glb_files/logo_300 ml round.glb';
            break;

        case get_current.endsWith('glb_files/500gms&450ml container_t.glb'):
            modelviewer.src = './glb_files/logo_500gms450ml container.glb';
            break;
        case get_current.endsWith('glb_files/500gms&450ml container_templecity.glb'):
            modelviewer.src = './glb_files/logo_500gms450ml container.glb';
            break;
        case get_current.endsWith('glb_files/500gms&450ml container_terra.glb'):
            modelviewer.src = './glb_files/logo_500gms450ml container.glb';
            break;
        case get_current.endsWith('glb_files/500gms&450ml container_tsangeethas.glb'):
            modelviewer.src = './glb_files/logo_500gms450ml container.glb';
            break;

        case get_current.endsWith('glb_files/500ml container_t.glb'):
            modelviewer.src = './glb_files/logo_500ml container.glb';
            break;
        case get_current.endsWith('glb_files/500ml container_terra.glb'):
            modelviewer.src = './glb_files/logo_500ml container.glb';
            break;
        case get_current.endsWith('glb_files/500ml container_trasagulla.glb'):
            modelviewer.src = './glb_files/logo_500ml container.glb';
            break;
        case get_current.endsWith('glb_files/500ml container_trigger.glb'):
            modelviewer.src = './glb_files/logo_500ml container.glb';
            break;

        case get_current.endsWith('glb_files/500ml round container_t.glb'):
            modelviewer.src = './glb_files/logo_500ml round container.glb';
            break;
        case get_current.endsWith('glb_files/500ml round_container_terra.glb'):
            modelviewer.src = './glb_files/logo_500ml round container.glb';
            break;
        case get_current.endsWith('glb_files/500ml round_container_trasagulla.glb'):
            modelviewer.src = './glb_files/logo_500ml round container.glb';
            break;
        case get_current.endsWith('glb_files/500ml round_container_trigger.glb'):
            modelviewer.src = './glb_files/logo_500ml round container.glb';
            break;

        case get_current.endsWith('glb_files/750ml round container_t.glb'):
            modelviewer.src = './glb_files/logo_750ml round container.glb';
            break;
        case get_current.endsWith('glb_files/750ml round container_tbiriyani.glb'):
            modelviewer.src = './glb_files/logo_750ml round container.glb';
            break;
        case get_current.endsWith('glb_files/750ml round container_thari.glb'):
            modelviewer.src = './glb_files/logo_750ml round container.glb';
            break;
        case get_current.endsWith('glb_files/750ml round container_trigger.glb'):
            modelviewer.src = './glb_files/logo_750ml round container.glb';
            break;

        case get_current.endsWith('glb_files/500ml rectangular_t.glb'):
            modelviewer.src = './glb_files/logo_500ml rectangular container .glb';
            break;
        case get_current.endsWith('glb_files/500ml rectangular_tgokul.glb'):
            modelviewer.src = './glb_files/logo_500ml rectangular container .glb';
            break;
        case get_current.endsWith('glb_files/500ml rectangular_terra.glb'):
            modelviewer.src = './glb_files/logo_500ml rectangular container .glb';
            break;

        case get_current.endsWith('glb_files/650ml rectangular_t.glb'):
            modelviewer.src = './glb_files/logo_650ml rectangular container .glb';
            break;
        case get_current.endsWith('glb_files/650ml rectangular_tgokul.glb'):
            modelviewer.src = './glb_files/logo_650ml rectangular container .glb';
            break;
        case get_current.endsWith('glb_files/650ml rectangular_terra.glb'):
            modelviewer.src = './glb_files/logo_650ml rectangular container .glb';
            break;

        case get_current.endsWith('glb_files/750ml rectangular_t.glb'):
            modelviewer.src = './glb_files/logo_750ml rectangular container .glb';
            break;
        case get_current.endsWith('glb_files/750ml rectangular_tgokul.glb'):
            modelviewer.src = './glb_files/logo_750ml rectangular container .glb';
            break;
        case get_current.endsWith('glb_files/750ml rectangular_terra.glb'):
            modelviewer.src = './glb_files/logo_750ml rectangular container .glb';
            break;

        case get_current.endsWith('glb_files/250gms sweet_t.glb'):
            modelviewer.src = './glb_files/logo_250 gms sweet.glb';
            break;
        case get_current.endsWith('glb_files/250gms sweet_tbites.glb'):
            modelviewer.src = './glb_files/logo_250 gms sweet.glb';
            break;
        case get_current.endsWith('glb_files/250gms sweet_tcarrot.glb'):
            modelviewer.src = './glb_files/logo_250 gms sweet.glb';
            break;
        case get_current.endsWith('glb_files/250gms sweet_tnellai.glb'):
            modelviewer.src = './glb_files/logo_250 gms sweet.glb';
            break;

        case get_current.endsWith('glb_files/devi_250_gms_te_sb.glb'):
            modelviewer.src = './glb_files/logo_250_gms_te_sb.glb';
            break;
        case get_current.endsWith('glb_files/250_te_diwali.glb'):
            modelviewer.src = './glb_files/logo_250_gms_te_sb.glb';
            break;
        case get_current.endsWith('glb_files/texture_250_gms_te_sb.glb'):
            modelviewer.src = './glb_files/logo_250_gms_te_sb.glb';
            break;

        case get_current.endsWith('glb_files/devi_500_gms_te_sb.glb'):
            modelviewer.src = './glb_files/logo_500_gms_te_sb.glb';
            break;
        case get_current.endsWith('glb_files/500_te_terra.glb'):
            modelviewer.src = './glb_files/logo_500_gms_te_sb.glb';
            break;
        case get_current.endsWith('glb_files/texture_500_gms_te_sb.glb'):
            modelviewer.src = './glb_files/logo_500_gms_te_sb.glb';
            break;

        case get_current.endsWith('glb_files/500gms sweet_t.glb'):
            modelviewer.src = './glb_files/logo_500gms sweet box .glb';
            break;
        case get_current.endsWith('glb_files/500gms sweet_t1.glb'):
            modelviewer.src = './glb_files/logo_500gms sweet box .glb';
            break;
        case get_current.endsWith('glb_files/500gms sweet_t3.glb'):
            modelviewer.src = './glb_files/logo_500gms sweet box .glb';
            break;
        case get_current.endsWith('glb_files/500gms sweet_t2.glb'):
            modelviewer.src = './glb_files/logo_500gms sweet box .glb';
            break;

        
        case get_current.endsWith('glb_files/1000gms sweet_t.glb'):
            modelviewer.src = './glb_files/logo_1000gms sweet box .glb';
            break;

        case get_current.endsWith('glb_files/1000mlcontainer_t.glb'):
            modelviewer.src = './glb_files/logo_1000 ml round.glb';
            break;
        case get_current.endsWith('glb_files/1000mlcontainer_terra.glb'):
            modelviewer.src = './glb_files/logo_1000 ml round.glb';
            break;
        case get_current.endsWith('glb_files/1000mlcontainer_thari.glb'):
            modelviewer.src = './glb_files/logo_1000 ml round.glb';
            break;
        case get_current.endsWith('glb_files/1000mlcontainer_trigger.glb'):
            modelviewer.src = './glb_files/logo_1000 ml round.glb';
            break;
    }
  }


  document.addEventListener("DOMContentLoaded", function(){
   if ( modelviewer.src.endsWith('glb_files/logo_120 ml round.glb') ){
    document.getElementById('texturesContainer').style.display = 'unset';
   }
   else if ( modelviewer.src.endsWith('glb_files/logo_250ml glass round.glb') ){
    document.getElementById('texturesContainer').style.display = 'none';
   }
   else if ( modelviewer.src.endsWith('glb_files/logo_300 ml round.glb') ){
    document.getElementById('texturesContainer').style.display = 'unset';
   }
   else if ( modelviewer.src.endsWith('glb_files/logo_250 ml round.glb') ){
    document.getElementById('texturesContainer').style.display = 'unset';
   }
   else if (modelviewer.src.endsWith('glb_files/logo_500gms450ml container.glb')){
    document.getElementById('texturesContainer').style.display = 'unset';
   }
   else if (modelviewer.src.endsWith('glb_files/logo_500ml container.glb')){
    document.getElementById('texturesContainer').style.display = 'unset';
   }
   else if (modelviewer.src.endsWith('glb_files/logo_250 gms sweet.glb')){
    document.getElementById('texturesContainer').style.display = 'unset';
   }
   else if (modelviewer.src.endsWith('glb_files/logo_250_gms_te_sb.glb')){
    document.getElementById('texturesContainer').style.display = 'unset';
   }
   else if (modelviewer.src.endsWith('glb_files/logo_500_gms_te_sb.glb')){
    document.getElementById('texturesContainer').style.display = 'unset';
   }
   else if (modelviewer.src.endsWith('glb_files/logo_500gms sweet box .glb')){
    document.getElementById('texturesContainer').style.display = 'unset';
   }
   else if (modelviewer.src.endsWith('glb_files/logo_1000gms sweet box .glb')){
    document.getElementById('texturesContainer').style.display = 'unset';
   }
   else if (modelviewer.src.endsWith('glb_files/logo_500ml round container.glb')){
    document.getElementById('texturesContainer').style.display = 'unset';
   }
   else if (modelviewer.src.endsWith('glb_files/logo_750ml round container.glb')){
    document.getElementById('texturesContainer').style.display = 'unset';
   }
   else if (modelviewer.src.endsWith('glb_files/logo_500ml rectangular container .glb')){
    document.getElementById('texturesContainer').style.display = 'unset';
   }
   else if (modelviewer.src.endsWith('glb_files/logo_750ml rectangular container .glb')){
    document.getElementById('texturesContainer').style.display = 'unset';
   }
   else if (modelviewer.src.endsWith('glb_files/logo_650ml rectangular container .glb')){
    document.getElementById('texturesContainer').style.display = 'unset';
   }
   else if (modelviewer.src.endsWith('glb_files/logo_1000 ml round.glb')){
    document.getElementById('texturesContainer').style.display = 'unset';
   }

  });


const getTopTextureButton = document.getElementById('uploadBtnT');
const getTopTextureButton2 = document.getElementById('uploadBtnT2');
const getTopTextureButton3 = document.getElementById('uploadBtnT3');

var uploadPlain = document.getElementById('uploadPlain');
var uploadTop = document.getElementById('uploadTop');
var uploadBottom = document.getElementById('uploadBottom');

  function opentwoTexture(){
    getTopTextureButton.style.display = 'none';
    getTopTextureButton2.style.display = 'block';
    getTopTextureButton3.style.display = 'block';
    uploadPlain.style.display = 'none';
    uploadTop.style.display = 'block';
    uploadBottom.style.display = 'block';
  }

  function showOneTexture(){
    getTopTextureButton.style.display = 'block';
    getTopTextureButton2.style.display = 'none';
    getTopTextureButton3.style.display = 'none';
    uploadPlain.style.display = 'block';
    uploadTop.style.display = 'none';
    uploadBottom.style.display = 'none';
  }


// ***********************************************  Top Texture****************************************************************************

  document.addEventListener("DOMContentLoaded", function () {
    const getTexture = document.getElementById('textureUploadContainer2');
    const uploadBtn = document.getElementById('uploadBtnT2');
    const viewer = document.getElementById("preview_model");
  
    uploadBtn.addEventListener('click', (e) => {

        if (username !== "" && username !== null) {
            
            switchModelToTexture();  
            e.preventDefault();
            getTexture.value = '';
            getTexture.click();
        }

        else{
            exportFunction();
        }

    });
  
    getTexture.addEventListener("change", function () {
      const file = this.files[0];
  
      if (!file) return;
  
      const reader = new FileReader();
      reader.addEventListener('load', async function () {
        const texture = await viewer.createTexture(reader.result);
  
        // Assuming 'Texture' is the name of the material you want to change
        const targetMaterialName = 'TopTexture';
  
        // Find the material by name
        const targetMaterial = viewer.model.materials.find(material => material.name === targetMaterialName);
  
        if (targetMaterial) {
          // Set the texture for baseColorTexture
           // Set the texture for baseColorTexture
           targetMaterial.pbrMetallicRoughness.baseColorTexture.setTexture(null);
        //    targetMaterial.setAlphaMode('OPAQUE');
           targetMaterial.pbrMetallicRoughness.setBaseColorFactor("#fff"); // White color
          targetMaterial.pbrMetallicRoughness.baseColorTexture.setTexture(texture);
        } else {
          console.error(`Material with name '${targetMaterialName}' not found.`);
        }
      });
  
      reader.readAsDataURL(file);
    });

});


// ***********************************************  Bottom Texture****************************************************************************

  document.addEventListener("DOMContentLoaded", function () {
    const getTexture = document.getElementById('textureUploadContainer3');
    const uploadBtn = document.getElementById('uploadBtnT3');
    const viewer = document.getElementById("preview_model");
  
    uploadBtn.addEventListener('click', (e) => {

        if (username !== "" && username !== null) {
            switchModelToTexture();
            e.preventDefault();
            getTexture.value = '';
            getTexture.click();
        }   

        else{
            exportFunction();
        }
        
    });
  
    getTexture.addEventListener("change", function () {
      const file = this.files[0];
  
      if (!file) return;
  
      const reader = new FileReader();
      reader.addEventListener('load', async function () {
        const texture = await viewer.createTexture(reader.result);
  
        // Assuming 'Texture' is the name of the material you want to change
        const targetMaterialName = 'Bottom1';
  
        // Find the material by name
        const targetMaterial = viewer.model.materials.find(material => material.name === targetMaterialName);
  
        if (targetMaterial) {
          // Set the texture for baseColorTexture
           // Set the texture for baseColorTexture
           targetMaterial.pbrMetallicRoughness.baseColorTexture.setTexture(null);
            targetMaterial.setAlphaMode('MASK');
           targetMaterial.pbrMetallicRoughness.setBaseColorFactor("#fff"); // White color
          targetMaterial.pbrMetallicRoughness.baseColorTexture.setTexture(texture);
        } else {
        //   console.error(`Material with name '${targetMaterialName}' not found.`);
        }
        const targetMaterialName2 = 'BottomTexture';
  
        // Find the material by name
        const targetMaterial2 = viewer.model.materials.find(material => material.name === targetMaterialName2);
  
        if (targetMaterial2) {
          // Set the texture for baseColorTexture
           // Set the texture for baseColorTexture
           targetMaterial2.pbrMetallicRoughness.baseColorTexture.setTexture(null);
        //    targetMaterial2.setAlphaMode('OPAQUE');
           targetMaterial2.pbrMetallicRoughness.setBaseColorFactor("#fff"); // White color
          targetMaterial2.pbrMetallicRoughness.baseColorTexture.setTexture(texture);
        } else {
        //   console.error(`Material with name '${targetMaterialName2}' not found.`);
        }
      });
  
      reader.readAsDataURL(file);
    });

});


// ******************************** common code to change logo models to texture models **************************************************

function switchModelToTexture() {
    const get_model_src = modelviewer.src;
    switch(get_model_src){
        case './glb_files/logo_120 ml round.glb':
            modelviewer.src = './glb_files/120 ml round_t.glb';
            break;
        case './glb_files/logo_250 ml round.glb':
            modelviewer.src = './glb_files/250 ml round_t.glb'
            break;
        case './glb_files/logo_250ml glass round.glb':
            modelviewer.src = './glb_files/250ml glass round_t.glb'
            break;
        case './glb_files/logo_300 ml round.glb':
            modelviewer.src = './glb_files/300ml_round_t.glb'
            break;
        case './glb_files/logo_500gms450ml container.glb':
            modelviewer.src = './glb_files/500gms&450ml container_t.glb'
            break;
        case './glb_files/logo_500ml container.glb':
            modelviewer.src = './glb_files/500ml container_t.glb'
            break;
        case './glb_files/logo_500ml round container.glb':
            modelviewer.src = './glb_files/500ml round container_t.glb'
            break;
        case './glb_files/logo_750ml round container.glb':
            modelviewer.src = './glb_files/750ml round container_t.glb'
            break;
        case './glb_files/logo_500ml rectangular container .glb':
            modelviewer.src = './glb_files/500ml rectangular_t.glb'
            break;
        case './glb_files/logo_650ml rectangular container .glb':
            modelviewer.src = './glb_files/650ml rectangular_t.glb'
            break;
        case './glb_files/logo_750ml rectangular container .glb':
            modelviewer.src = './glb_files/750ml rectangular_t.glb'
            break;
        case './glb_files/logo_250 gms sweet.glb':
            modelviewer.src = './glb_files/250gms sweet_t.glb'
            break;
        case './glb_files/logo_250_gms_te_sb.glb':
            modelviewer.src = './glb_files/texture_250_gms_te_sb.glb'
            break;
        case './glb_files/logo_500_gms_te_sb.glb':
            modelviewer.src = './glb_files/texture_500_gms_te_sb.glb'
            break;
        case './glb_files/logo_500gms sweet box .glb':
            modelviewer.src = './glb_files/500gms sweet_t.glb'
            break;
        case './glb_files/logo_1000gms sweet box .glb':
            modelviewer.src = './glb_files/1000gms sweet_t.glb'
            break;
        case './glb_files/logo_1000 ml round.glb':
            modelviewer.src = './glb_files/1000mlcontainer_t.glb'
            break;
    }
}

// ************************************************ common code ends ********************************************************************


var getName = document.getElementById('customername');
var getEmail1 = document.getElementById('customermail');
// var getEmail = document.getElementById('customermail').value;
var getPhoneNumber = document.getElementById('customerphone');
var getOtpInput = document.getElementById('otpText');
var getOTPStatus = document.getElementById('otpStatus');
const getOTPBtn = document.getElementById('otpButton');
const getSubmitBtn = document.getElementById('submitBtn');

getPhoneNumber.addEventListener("input", function(){
    var phoneNumber = getPhoneNumber.value.trim(); // Remove leading and trailing spaces

    // Define an array of invalid phone numbers
    var invalidPhoneNumbers = [
        "0000000000",
        "1111111111",
        "2222222222",
        "3333333333",
        "4444444444",
        "5555555555",
        "6666666666",
        "7777777777",
        "8888888888",
        "9999999999",
        "1234567890",
        "0987654321",
        "0123456789"
        // Add more patterns as needed
    ];

    // Check if the entered phone number is in the invalid array
    if (invalidPhoneNumbers.includes(phoneNumber)) {
        // Not a valid phone number, clear the input
        getPhoneNumber.value = '';
        alert("Please enter a valid phone number.");
    }

});

getEmail1.addEventListener("input", function(){
    getOTPBtn.style.pointerEvents = 'auto';
    getOTPBtn.style.backgroundColor = '#198754';
    getOTPBtn.style.borderColor = '#198754';
       
    if (getEmail1.value == '' || !getEmail1.value.includes('@') ){
        getOTPBtn.style.pointerEvents = 'none';
        getOTPBtn.style.backgroundColor = '#47bb85';
        getOTPBtn.style.borderColor = '#47bb85';
    }
  });

  var otp;
  getOTPBtn.addEventListener("click", function(e){
    otp = generateOTP();
    getOtpInput.value = '';
    getOtpInput.style.pointerEvents = 'auto';
    getOtpInput.disabled = false;

    var getEmail = getEmail1.value;

    sendOTPandEmail(otp, getEmail);
  });

  function generateOTP() {
    return Math.floor(100000 + Math.random() * 900000);
  }

getOtpInput.addEventListener("input", function(e){
    var getOTPValue = e.target.value;
    if (getOTPValue == otp){
        getOTPStatus.innerHTML = 'Otp Verified Successfully';
        getOtpInput.style.pointerEvents = 'none';
        getOtpInput.disabled = true;
        getSubmitBtn.style.pointerEvents = 'auto';
    }
    else{
        getOTPStatus.innerHTML = '';
        getSubmitBtn.style.pointerEvents = 'none';
    }
});


function sendOTPandEmail(otp, getEmail){
 var xhr = new XMLHttpRequest();
 var url = 'otp.php'
 var params = "otp=" + otp + "&email2=" + getEmail;


 xhr.open('POST', url, true);
 xhr.setRequestHeader('Content-type', 'application/x-www-form-urlencoded');
 xhr.onreadystatechange = function(){
    if (xhr.readyState == 4 && xhr.status == 200){
        // var jsonResponse = JSON.parse(xhr.responseText);

        // if (jsonResponse !== ''){
        //     console.log(jsonResponse.OTPValue)
        // }
        alert('OTP sent. Check inbox/spam. If not, wait and check again.');
    }
    else{
        console.log('not working');
    }
 };
 xhr.send(params)
}



if (username) {
    // Show the dropdown if the cookie indicates it should be shown
    var getSignInButton = document.getElementById('toggleDropdownButton');
    getSignInButton.innerHTML = 'Signed In';
    getSignInButton.style.pointerEvents = 'none';
    var dropdownButton = document.getElementById('toggleDropdownButton');
    var dropdown = new bootstrap.Dropdown(dropdownButton);
    dropdown.show();
}


/********* *********************************** Code to send uploaded files via email ******************************************************** */


document.getElementById('textureUploadContainer').addEventListener('change', function(){


    var modelInfoValue = document.getElementById('model_info').innerHTML;

    var formData = new FormData();
    Array.from(this.files).forEach(function(file, index) {
      formData.append('file' + index, file);
    });

    formData.append('modelInfo', modelInfoValue);
    formData.append('username', username);
    formData.append('usermail', usermail);
    formData.append('userphone', userphone);
    
    var xhr = new XMLHttpRequest();
    xhr.open('POST', 'upload.php', true);
    
    xhr.onreadystatechange = function() {
      if (xhr.readyState == 4 && xhr.status == 200) {
        // console.log('Files uploaded successfully:', xhr.responseText);
        // alert('Files uploaded successfully.');
      }
    };
    
    xhr.send(formData);
});
document.getElementById('textureUploadContainer2').addEventListener('change', function(){

    var modelInfoValue = document.getElementById('model_info').innerHTML;

    var formData = new FormData();
    Array.from(this.files).forEach(function(file, index) {
      formData.append('file' + index, file);
    });
    formData.append('modelInfo', modelInfoValue);
    formData.append('username', username);
    formData.append('usermail', usermail);
    formData.append('userphone', userphone);

    var xhr = new XMLHttpRequest();
    xhr.open('POST', 'upload.php', true);
    
    xhr.onreadystatechange = function() {
      if (xhr.readyState == 4 && xhr.status == 200) {
        // console.log('Files uploaded successfully:', xhr.responseText);
        // alert('Files uploaded successfully.');
      }
    };
    
    xhr.send(formData);
});
document.getElementById('textureUploadContainer3').addEventListener('change', function(){

    var modelInfoValue = document.getElementById('model_info').innerHTML;


    var formData = new FormData();
    Array.from(this.files).forEach(function(file, index) {
      formData.append('file' + index, file);
    });
    
    formData.append('modelInfo', modelInfoValue);
    formData.append('username', username);
    formData.append('usermail', usermail);
    formData.append('userphone', userphone);


    var xhr = new XMLHttpRequest();
    xhr.open('POST', 'upload.php', true);
    
    xhr.onreadystatechange = function() {
      if (xhr.readyState == 4 && xhr.status == 200) {
        // console.log('Files uploaded successfully:', xhr.responseText);
        // alert('Files uploaded successfully.');
      }
    };
    
    xhr.send(formData);
});

document.addEventListener("DOMContentLoaded", function(){
    
    // Get the 'model-viewer' element
    var modelviewer1 = document.getElementById('preview_model');

    var modelName = model_text.innerHTML;
    // Retrieve stored 'src' from localStorage
    var storedSrc = localStorage.getItem('storedSrc');

    var modelName1 = localStorage.getItem('modelText');


    // If stored 'src' is not empty, set it to the 'model-viewer'
    if (storedSrc && modelName1) {
        switch(true){
            case storedSrc.includes('120'):
                openGLB('round120_ml'); showOneTexture();
                break;
                
            case storedSrc.includes('glass'):
                openGLB('glass250_ml');showOneTexture();
                break;

            case storedSrc.includes('250 ml'):
                openGLB('round250_ml');showOneTexture();
                break;

            case storedSrc.includes('300'):
                openGLB('round300_ml');showOneTexture();
                break;

            case storedSrc.includes('450'):
                openGLB('container450_ml');showOneTexture();
                break;

            case storedSrc.includes('500ml container'):
                openGLB('container500_ml');showOneTexture();
                break;

            case storedSrc.includes('500ml rectang'):
                console.log("500ml rectangular triggerd");
                openGLB('rectangular500_ml');showOneTexture();
                break;

            case storedSrc.includes('650ml rectang'):
                openGLB('rectangular650_ml');showOneTexture();
                break;

            case storedSrc.includes('750ml rectang'):
                openGLB('rectangular750_ml');showOneTexture();
                break;

            case storedSrc.includes('500ml round'):
                openGLB('round500_ml');showOneTexture();
                break;

            case storedSrc.includes('750ml round'):
                openGLB('roundContainer750_ml');showOneTexture();
                break;

            case storedSrc.includes('500gms'):
                openGLB('sweet500_ml');opentwoTexture();
                break;

            case storedSrc.includes('1000gms'):
                openGLB('sweet1000_gms');showOneTexture();
                break;

            case storedSrc.includes('gms sweet'):
                openGLB('sweet250_ml');opentwoTexture();
                break;

            case storedSrc.includes('250_gms_te'):
                openGLB('sweet250_ml_te');opentwoTexture();
                break;

            case storedSrc.includes('500_gms_te'):
                openGLB('sweet500_ml_te');opentwoTexture();
                break;


            case storedSrc.includes('1000 ml'):
                openGLB('round1000_ml');showOneTexture();
                break;

        }
        model_text.innerHTML = modelName1;
        
    } 
    else {
        // If stored 'src' is empty, store the current 'src' in localStorage
        var currentSrc = modelviewer1.src;
        localStorage.setItem('storedSrc', currentSrc);
        localStorage.setItem('modelText', modelName);
        const modal_text = document.getElementById('model_info');
        modal_text.style.display = 'unset';
    }

    // Update the stored 'src' every second
    setInterval(function() {
        var modelSrc = modelviewer1.src;
        var modelName2 = model_text.innerHTML;
        localStorage.setItem('storedSrc', modelSrc);
        localStorage.setItem('modelText', modelName2);
    }, 1000);
});
