const SCALE_STEP = 25;
const MIN_SCALE = 25;
const MAX_SCALE = 100;
const DEFAULT_SCALE = 100;
const SCALE_DIVIDER = 100;
const DEFAULT_EFFECT = 'none';

// Настройки эффектов (мин/макс, шаг, единицы измерения, CSS-свойство)
const EFFECTS = {
  none: { min: 0, max: 100, step: 1, unit: '', filter: 'none' },
  chrome: { min: 0, max: 1, step: 0.1, unit: '', filter: 'grayscale' },
  sepia: { min: 0, max: 1, step: 0.1, unit: '', filter: 'sepia' },
  marvin: { min: 0, max: 100, step: 1, unit: '%', filter: 'invert' },
  phobos: { min: 0, max: 3, step: 0.1, unit: 'px', filter: 'blur' },
  heat: { min: 1, max: 3, step: 0.1, unit: '', filter: 'brightness' }
};

const uploadFormElement = document.querySelector('.img-upload__form');
const imagePreviewElement = uploadFormElement.querySelector('.img-upload__preview img');
const scaleValueElement = uploadFormElement.querySelector('.scale__control--value');
const scaleSmallerElement = uploadFormElement.querySelector('.scale__control--smaller');
const scaleBiggerElement = uploadFormElement.querySelector('.scale__control--bigger');
const effectLevelElement = uploadFormElement.querySelector('.img-upload__effect-level');
const effectLevelValueElement = uploadFormElement.querySelector('.effect-level__value');
const sliderElement = uploadFormElement.querySelector('.effect-level__slider');
const effectsListElement = uploadFormElement.querySelector('.effects__list');
const effectNoneElement = uploadFormElement.querySelector('#effect-none');

let currentScale = DEFAULT_SCALE;
let currentEffect = DEFAULT_EFFECT;

// --- Масштаб ---
const applyScale = (value) => {
  scaleValueElement.value = `${value}%`;
  imagePreviewElement.style.transform = `scale(${value / SCALE_DIVIDER})`;
};

const resetScale = () => {
  currentScale = DEFAULT_SCALE;
  applyScale(currentScale);
};

const onScaleSmallerClick = () => {
  if (currentScale > MIN_SCALE) {
    currentScale -= SCALE_STEP;
    applyScale(currentScale);
  }
};

const onScaleBiggerClick = () => {
  if (currentScale < MAX_SCALE) {
    currentScale += SCALE_STEP;
    applyScale(currentScale);
  }
};

// --- Эффекты ---
noUiSlider.create(sliderElement, {
  range: { min: EFFECTS[DEFAULT_EFFECT].min, max: EFFECTS[DEFAULT_EFFECT].max },
  start: EFFECTS[DEFAULT_EFFECT].max,
  step: EFFECTS[DEFAULT_EFFECT].step,
  connect: 'lower',
  format: {
    to: (value) => Number(value),
    from: (value) => Number(value)
  }
});

const updateFilter = (value) => {
  const effect = EFFECTS[currentEffect];
  effectLevelValueElement.value = value;
  imagePreviewElement.style.filter = currentEffect === DEFAULT_EFFECT
    ? 'none'
    : `${effect.filter}(${value}${effect.unit})`;
};

const resetEffects = () => {
  effectNoneElement.checked = true;
  currentEffect = DEFAULT_EFFECT;
  effectLevelElement.classList.add('hidden');
  imagePreviewElement.style.filter = 'none';
  effectLevelValueElement.value = '';
};

const showEffect = (effect) => {
  effectLevelElement.classList.remove('hidden');

  // Слайдер сбрасывается на максимум выбранного эффекта
  sliderElement.noUiSlider.updateOptions({
    range: { min: effect.min, max: effect.max },
    start: effect.max,
    step: effect.step
  });
  updateFilter(effect.max);
};

const onSliderUpdate = (values, handle) => {
  updateFilter(values[handle]);
};

const onEffectsListChange = (evt) => {
  if (evt.target.name !== 'effect') {
    return;
  }

  currentEffect = evt.target.value;

  if (currentEffect === DEFAULT_EFFECT) {
    resetEffects();
    return;
  }

  showEffect(EFFECTS[currentEffect]);
};

scaleSmallerElement.addEventListener('click', onScaleSmallerClick);
scaleBiggerElement.addEventListener('click', onScaleBiggerClick);
sliderElement.noUiSlider.on('update', onSliderUpdate);
effectsListElement.addEventListener('change', onEffectsListChange);

export { resetScale, resetEffects };
