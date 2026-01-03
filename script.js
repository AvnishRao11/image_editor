let filters={
    brightness:{
        value:100,
        min:0,
        max:200,
        unit:"%"
    },
    contrast:{
        value:100,
        min:0,
        max:200,
        unit:"%"
    },
    saturation:{
        value:100,
        min:0,
        max:200,
        unit:"%"
    },
    hueRotation:{
        value:0,
        min:0,
        max:360,
        unit:"deg"
    },
    blur:{
        value:0,
        min:0,
        max:20,
        unit:"px"
    },
    grayscale:{
        value:0,
        min:0,
        max:100,
        unit:"%",
    },
    sepia:{
        value:0,
        min:0,
        max:100,
        unit:"%"

    },
    opacity:{
        value:100,
        min:0,
        max:100,
        unit:"%"
    },
    invert:{
        value:0,
        min:0,
        max:100,
        unit:"%"
    },
}
const imageCanvas=document.querySelector('#image-canvas');
const canvasCtx=imageCanvas.getContext('2d');
const imgInput=document.querySelector('#image-input');
const filterContainer=document.querySelector('.filters');
const resetBtn=document.querySelector('#reset-btn');
const downloadBtn=document.querySelector('#download-btn');
const presetContainer=document.querySelector('.presets');

let file=null;
let image =null;

function createFilterElement(name,unit="%",value,min, max){
    const div=document.createElement('div');
    div.classList.add('filter');

    const input=document.createElement('input');
    input.type="range",
    input.min=min;
    input.max=max;
    input.value=value;
    input.id=name;

    const p=document.createElement('p');
    p.innerText=name;

    div.appendChild(p);
    div.appendChild(input);
    input.addEventListener('input',(evt)=>{
        filters[name].value=evt.target.value;
        applyFilters();


    })
    return div;
}
function createFilters(){
    Object.keys(filters).forEach((key)=>{
        const filterElement=createFilterElement(key,filters[key].unit,filters[key].value,filters[key].min,filters[key].max);
        filterContainer.appendChild(filterElement);
    })
}
createFilters();

imgInput.addEventListener('change',(evt)=>{
    const file=evt.target.files[0];
    const imgPlaceholder=document.querySelector('.placeholder');
    imgPlaceholder.style.display="none";
    imageCanvas.style.display="block";

    const img=new Image();
    img.src=URL.createObjectURL(file);

    img.onload=()=>{
        image=img;
        imageCanvas.width=img.width;
        imageCanvas.height=img.height;
        canvasCtx.drawImage(img,0,0);
    }

})


function applyFilters(){
    if(!image) return;
    canvasCtx.clearRect(0,0,imageCanvas.width,imageCanvas.height);
    canvasCtx.filter=`brightness(${filters.brightness.value}${filters.brightness.unit})
      contrast(${filters.contrast.value}${filters.contrast.unit})
    saturate(${filters.saturation.value}${filters.saturation.unit})
    hue-rotate(${filters.hueRotation.value}${filters.hueRotation.unit})
    blur(${filters.blur.value}${filters.blur.unit})
    grayscale(${filters.grayscale.value}${filters.grayscale.unit})
    sepia(${filters.sepia.value}${filters.sepia.unit})
    opacity(${filters.opacity.value}${filters.opacity.unit})
    invert(${filters.invert.value}${filters.invert.unit})`;
    canvasCtx.drawImage(image,0,0);
}


resetBtn.addEventListener('click',()=>{
    filters={
    brightness:{
        value:100,
        min:0,
        max:200,
        unit:"%"
    },
    contrast:{
        value:100,
        min:0,
        max:200,
        unit:"%"
    },
    saturation:{
        value:100,
        min:0,
        max:200,
        unit:"%"
    },
    hueRotation:{
        value:0,
        min:0,
        max:360,
        unit:"deg"
    },
    blur:{
        value:0,
        min:0,
        max:20,
        unit:"px"
    },
    grayscale:{
        value:0,
        min:0,
        max:100,
        unit:"%",
    },
    sepia:{
        value:0,
        min:0,
        max:100,
        unit:"%"

    },
    opacity:{
        value:100,
        min:0,
        max:100,
        unit:"%"
    },
    invert:{
        value:0,
        min:0,
        max:100,
        unit:"%"
    },
    }
    applyFilters();
    filterContainer.innerHTML="";
    createFilters();
})

downloadBtn.addEventListener('click',()=>{
    const link=document.createElement('a');
    link.download='edited-image.png';
    link.href=imageCanvas.toDataURL();
    link.click();
})

const presets = {
  normal: {
    brightness: 100,
    contrast: 100,
    saturation: 100,
    hueRotation: 0,
    blur: 0,
    grayscale: 0,
    sepia: 0,
    opacity: 100,
    invert: 0
  },

  vintage: {
    brightness: 110,
    contrast: 90,
    saturation: 70,
    hueRotation: 10,
    blur: 1,
    grayscale: 10,
    sepia: 35,
    opacity: 100,
    invert: 0
  },

  warm: {
    brightness: 105,
    contrast: 105,
    saturation: 120,
    hueRotation: -10,
    blur: 0,
    grayscale: 0,
    sepia: 15,
    opacity: 100,
    invert: 0
  },

  cool: {
    brightness: 95,
    contrast: 110,
    saturation: 90,
    hueRotation: 15,
    blur: 0,
    grayscale: 0,
    sepia: 0,
    opacity: 100,
    invert: 0
  },

  blackAndWhite: {
    brightness: 100,
    contrast: 120,
    saturation: 0,
    hueRotation: 0,
    blur: 0,
    grayscale: 100,
    sepia: 0,
    opacity: 100,
    invert: 0
  },

  cinematic: {
    brightness: 105,
    contrast: 125,
    saturation: 110,
    hueRotation: -5,
    blur: 0,
    grayscale: 0,
    sepia: 10,
    opacity: 100,
    invert: 0
  },

  faded: {
    brightness: 115,
    contrast: 85,
    saturation: 80,
    hueRotation: 0,
    blur: 0,
    grayscale: 5,
    sepia: 10,
    opacity: 100,
    invert: 0
  },

  dramatic: {
    brightness: 95,
    contrast: 140,
    saturation: 130,
    hueRotation: 0,
    blur: 0,
    grayscale: 0,
    sepia: 0,
    opacity: 100,
    invert: 0
  },

  inverted: {
    brightness: 100,
    contrast: 100,
    saturation: 100,
    hueRotation: 0,
    blur: 0,
    grayscale: 0,
    sepia: 0,
    opacity: 100,
    invert: 100
  }
};

Object.keys(presets).forEach(presetName => {
    const presetButton=document.createElement('button');
    presetButton.classList.add('btn');
    presetButton.innerText=presetName;
    presetContainer.appendChild(presetButton);

    presetButton.addEventListener('click',()=>{
        const preset=presets [presetName];
        Object.keys(preset).forEach(key=>{
            filters[key].value=preset[key];
        });
        applyFilters();
        filterContainer.innerHTML="";
        createFilters();

    })    

})

