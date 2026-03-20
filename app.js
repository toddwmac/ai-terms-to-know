/* Minimal SPA for AI Terminology - Vanilla JS (expanded features: quiz controls, flashcard list management) */
const TERMS = [
  {id:'ml',term:'Machine Learning',def:'Algorithms that enable systems to learn from data and improve performance on tasks without explicit programming. Machine learning encompasses a variety of techniques that infer patterns, make predictions, and adapt as more data becomes available, and is used across industries for recommendation, forecasting, and automation.',examples:['Supervised learning, unsupervised learning, classification'],tags:['core','ml']},
  {id:'dl',term:'Deep Learning',def:'A subset of machine learning that uses multi-layered neural networks to model complex patterns in large datasets. Deep learning excels at tasks like image recognition, speech synthesis, and natural language understanding by automatically learning hierarchical feature representations from raw input.',examples:['CNNs for images','RNNs for sequences'],tags:['core','dl']},
  {id:'nn',term:'Neural Network',def:'A computational model composed of interconnected nodes (neurons) organized in layers that transform inputs into outputs through learned weights and nonlinear activations. Neural networks can approximate complex functions and form the basis of most modern deep learning systems.',examples:['Perceptron, MLP, CNN'],tags:['dl']},
  {id:'llm',term:'Large Language Model',def:'A transformer-based language model trained on massive text corpora to generate, summarize, translate, or answer questions in natural language. LLMs capture statistical patterns of language and can be adapted to many downstream tasks through prompting or fine-tuning.',examples:['GPT, BERT, PaLM'],tags:['nlp','llm']},
  {id:'transformer',term:'Transformer',def:'A neural architecture that relies on self-attention mechanisms to weight relationships between input elements, enabling efficient parallel processing of sequences. Transformers revolutionized NLP and have been extended to vision, audio, and multimodal tasks.',examples:['Attention mechanism, positional encodings'],tags:['architecture']},
  {id:'overfitting',term:'Overfitting',def:'When a model captures noise or idiosyncrasies in the training data rather than underlying patterns, resulting in poor generalization to new data. Overfitting is diagnosed when training performance is high but validation/test performance is significantly worse.',examples:['High train accuracy, low test accuracy'],tags:['ml']},
  {id:'regularization',term:'Regularization',def:'Techniques used to constrain models and reduce overfitting by penalizing complexity or introducing noise during training. Common methods include weight penalties, dropout, early stopping, and data augmentation to encourage simpler, more generalizable solutions.',examples:['L2, dropout, data augmentation'],tags:['ml']},
  {id:'gradient_descent',term:'Gradient Descent',def:'An iterative optimization algorithm that updates model parameters by computing gradients of a loss function and moving parameters in the direction that reduces error. Variants like SGD, momentum, and Adam adjust learning dynamics for faster and more stable convergence.',examples:['SGD, Adam, momentum'],tags:['math','optimization']},
  {id:'backprop',term:'Backpropagation',def:'A method for efficiently computing gradients of the loss with respect to neural network weights by applying the chain rule backward through the network layers. Backpropagation enables gradient-based optimization and is fundamental to training deep models.',examples:['Gradient flow through network layers'],tags:['dl']},
  {id:'fine_tuning',term:'Fine-tuning',def:'Adapting a pre-trained model to a specific downstream task by continuing training on task-specific data, often with lower learning rates. Fine-tuning leverages learned representations to achieve high performance with less data and compute than training from scratch.',examples:['Task-specific finetune of an LLM'],tags:['transfer','llm']},
  {id:'inference',term:'Inference',def:'The process of using a trained model to make predictions on new, unseen data. Inference emphasizes runtime efficiency, latency, and resource constraints, especially when models are deployed to production or edge devices.',examples:['Run model to classify images or generate text'],tags:['core']},
  {id:'tokenization',term:'Tokenization',def:'Converting raw text into discrete units (tokens) suitable for model processing. Tokenization strategies (word, subword, byte-pair) affect vocabulary size, handling of rare words, and model performance, and are integral to modern NLP pipelines.',examples:['WordPiece, BPE, byte-level'],tags:['nlp']},
  {id:'unsupervised',term:'Unsupervised Learning',def:'Learning patterns, structure, or representations from unlabeled data without explicit target outputs. Unsupervised methods include clustering, dimensionality reduction, and generative modeling to discover latent structure or compress information.',examples:['Clustering, PCA, autoencoders'],tags:['ml']},
  {id:'reinforcement',term:'Reinforcement Learning',def:'A learning paradigm where agents learn to make sequential decisions by interacting with an environment and receiving rewards. RL algorithms optimize policies to maximize cumulative reward and are used in control, robotics, and game-playing applications.',examples:['Q-learning, policy gradients, actor-critic'],tags:['ml','rl']},
  {id:'bias',term:'Bias (in ML)',def:'Systematic errors or prejudices in data, models, or evaluation that lead to unfair, skewed, or harmful outcomes for certain groups. Bias can originate from dataset collection, labeling, or model assumptions and requires careful measurement and mitigation.',examples:['Dataset imbalance, label bias'],tags:['ethics']},
  {id:'perceptron',term:'Perceptron',def:'A simple linear binary classifier that computes a weighted sum of inputs and applies an activation to make a decision. Perceptrons are the earliest form of neural units and help illustrate how weight updates via learning algorithms can shape decision boundaries.',examples:['Single-layer perceptron for binary classification'],tags:['nn','history']},
  {id:'cnn',term:'Convolutional Neural Network',def:'A neural network architecture that uses convolutional layers to extract spatially local features from grid-like data (images). CNNs use weight sharing and pooling to be translation-invariant and have been foundational for computer vision breakthroughs.',examples:['Image classification, object detection'],tags:['dl','vision']},
  {id:'rnn',term:'Recurrent Neural Network',def:'A class of neural networks designed to process sequential data by maintaining internal state across time steps. RNN variants (LSTM, GRU) address vanishing gradients and are used for language modeling, time series, and sequence prediction tasks.',examples:['Language modeling, sequence labeling'],tags:['dl','sequence']},
  {id:'attention',term:'Attention Mechanism',def:'A method that allows models to weight the importance of different parts of the input when producing each output, enabling flexible context-dependent computation. Attention underpins transformers and improves performance on tasks requiring long-range dependencies.',examples:['Scaled dot-product attention'],tags:['architecture']},
  {id:'embedding',term:'Embedding',def:'A dense vector representation that maps discrete objects (words, items, users) into continuous space where semantic or relational properties are encoded. Embeddings are learned to capture similarity and are used in search, recommendation, and language models.',examples:['Word2Vec, sentence embeddings'],tags:['nlp','representations']},
  {id:'feature_engineering',term:'Feature Engineering',def:'The process of transforming raw data into informative features that improve model performance. It includes normalization, encoding, aggregation, and domain-specific transformations and remains crucial when automated feature learning is limited.',examples:['One-hot encoding, scaling, derived features'],tags:['ml','data']},
  {id:'transfer_learning',term:'Transfer Learning',def:'Reusing knowledge from a model trained on one task to improve learning on a different but related task. Transfer learning reduces training time and data requirements by leveraging pre-trained representations, especially in image and language domains.',examples:['Using ImageNet pre-trained models for new tasks'],tags:['transfer']},
  {id:'hyperparameter',term:'Hyperparameter',def:'Configuration settings external to the model that govern training behavior (learning rate, batch size, regularization strength). Hyperparameters are selected via search or heuristics and significantly affect model convergence and performance.',examples:['Learning rate, batch size, number of layers'],tags:['ml','tuning']},
  {id:'loss',term:'Loss Function',def:'A mathematical function that quantifies the difference between a model\'s predictions and the ground truth; training minimizes this loss to improve performance. Choice of loss affects optimization behavior and aligns the model with task objectives.',examples:['Cross-entropy, MSE'],tags:['ml']},
  {id:'epoch',term:'Epoch',def:'One full pass through the entire training dataset during model training. Multiple epochs allow the model to iteratively refine parameters, but too many epochs can lead to overfitting if not regularized or validated properly.',examples:['Epochs used in training loops'],tags:['training']}
];

// Simple app state
const state = {view:'glossary',query:'',selected:null,cardIndex:0,cardOrder:[],showFlashList:false,quizActive:false,quizQuestions:[],quizIndex:0,quizScore:0,quizSource:'glossary',quizCount:5};

// Utilities
const $ = sel => document.querySelector(sel);
const on = (el,ev,fn)=>el.addEventListener(ev,fn);

function getFlashcardIds(){ return JSON.parse(localStorage.getItem('ai.flashcards')||'[]'); }
function setFlashcardIds(ids){ localStorage.setItem('ai.flashcards', JSON.stringify(ids)); }
function loadFlashcards(){ const ids = getFlashcardIds(); return ids.map(id=> TERMS.find(t=>t.id===id)).filter(Boolean); }

function init(){
  // Wire up UI
  on(document,'click',(e)=>{
    const nav = e.target.closest('[data-view]');
    if(nav){ state.view = nav.dataset.view; state.quizActive = false; render(); }
  });
  const searchEl = $('#search'); if(searchEl) searchEl.addEventListener('input', e=>{ state.query=e.target.value.toLowerCase(); render(); });
  const themeBtn = $('#themeToggle'); if(themeBtn) themeBtn.addEventListener('click', toggleTheme);
  render();
}

function toggleTheme(){ document.documentElement.classList.toggle('light'); localStorage.setItem('ai.terms.theme', document.documentElement.classList.contains('light')?'light':'dark'); }

function render(){
  const app = $('#app'); if(!app) return; app.innerHTML='';
  if(state.view==='glossary') renderGlossary(app);
  else if(state.view==='flashcards') renderFlashcards(app);
  else if(state.view==='quiz') renderQuiz(app);
}

function filteredTerms(){
  if(!state.query) return TERMS;
  return TERMS.filter(t=> t.term.toLowerCase().includes(state.query) || t.def.toLowerCase().includes(state.query) || (t.tags||[]).join(' ').includes(state.query));
}

function renderGlossary(root){
  const header = document.createElement('div'); header.className='view-header'; header.innerHTML=`<h2>Glossary</h2><div>${TERMS.length} terms</div>`;
  root.appendChild(header);
  const grid = document.createElement('div'); grid.className='term-grid';
  const list = filteredTerms();
  list.forEach(t=>{
    const tpl = document.getElementById('term-card');
    const fragment = tpl.content.cloneNode(true);
    fragment.querySelector('.term-title').textContent = t.term;
    fragment.querySelector('.term-snippet').textContent = t.def;
    const tagWrap = fragment.querySelector('.term-tags');
    (t.tags||[]).slice(0,3).forEach(tag=>{ const s=document.createElement('span'); s.className='tag'; s.textContent=tag; tagWrap.appendChild(s); });

    // flashcard indicator / toggle
    const ids = getFlashcardIds();
    const inList = ids.includes(t.id);
    const toggle = document.createElement('button');
    toggle.className = 'btn flash-toggle';
    toggle.textContent = inList ? 'In Flashcards' : 'Add';
    toggle.addEventListener('click', (e)=>{
      e.stopPropagation();
      let cur = getFlashcardIds();
      if(cur.includes(t.id)){
        cur = cur.filter(id=>id!==t.id);
      } else {
        cur.push(t.id);
      }
      setFlashcardIds(cur);
      render();
    });

    const learnBtn = fragment.querySelector('.learn-btn');
    learnBtn.parentNode.insertBefore(toggle, learnBtn);
    learnBtn.addEventListener('click', (e)=>{ e.stopPropagation(); state.selected=t; state.view='detail'; renderDetail(t); });

    grid.appendChild(fragment);
  });
  root.appendChild(grid);
}

function renderDetail(t){
  const app = $('#app'); app.innerHTML='';
  const back = document.createElement('button'); back.textContent='← Back'; back.className='btn'; back.addEventListener('click', ()=>{ state.view='glossary'; render(); });
  const h = document.createElement('div'); h.className='view-header'; h.appendChild(back); const title=document.createElement('h2'); title.textContent=t.term; h.appendChild(title);
  app.appendChild(h);
  const detail = document.createElement('section'); detail.className='detail';
  const p = document.createElement('p'); p.textContent = t.def; detail.appendChild(p);
  if(t.examples && t.examples.length){ const ex = document.createElement('div'); ex.innerHTML = '<h4>Examples</h4>'; const ul=document.createElement('ul'); t.examples.forEach(x=>{ const li=document.createElement('li'); li.textContent=x; ul.appendChild(li); }); ex.appendChild(ul); detail.appendChild(ex); }
  const row = document.createElement('div'); row.className='controls-row';
  const add = document.createElement('button'); add.className='btn'; add.textContent='Add to flashcards'; add.addEventListener('click', ()=>{ const ids = getFlashcardIds(); if(!ids.includes(t.id)){ ids.push(t.id); setFlashcardIds(ids); add.textContent='Added'; } });
  const promptInput = document.createElement('textarea'); promptInput.className='prompt-input'; promptInput.rows = 2; promptInput.value = `Tell me more about the AI term: ${t.term}`;
  promptInput.style.flex = '1'; promptInput.style.minWidth = '220px';
  const copyBtn = document.createElement('button'); copyBtn.className='btn'; copyBtn.textContent='Copy Prompt'; copyBtn.addEventListener('click', async ()=>{ try{ await navigator.clipboard.writeText(promptInput.value); const prev = copyBtn.textContent; copyBtn.textContent='Copied!'; setTimeout(()=>{ copyBtn.textContent=prev; },1500); }catch(err){ alert('Copy failed: '+err); } });
  row.appendChild(add); row.appendChild(promptInput); row.appendChild(copyBtn); detail.appendChild(row);
  app.appendChild(detail);
}

// Flashcards
function renderFlashcards(root){
  const header=document.createElement('div'); header.className='view-header'; header.innerHTML='<h2>Flashcards</h2><div></div>';
  // Show Flash Card List toggle
  const showBtn = document.createElement('button'); showBtn.className='btn'; showBtn.textContent = state.showFlashList? 'Hide Flash Card List' : 'Show Flash Card List';
  showBtn.addEventListener('click', ()=>{ state.showFlashList = !state.showFlashList; render(); });
  header.appendChild(showBtn);
  root.appendChild(header);
  const cards = loadFlashcards();
  if(!cards.length){ state.cardOrder = []; state.cardIndex = 0; const p=document.createElement('p'); p.textContent='No flashcards yet. Add terms from the glossary.'; root.appendChild(p); return; }

  // Keep state.cardOrder in sync with stored flashcards
  const cardIds = cards.map(c=>c.id);
  state.cardOrder = state.cardOrder.filter(c=> c && cardIds.includes(c.id));
  if(!state.cardOrder.length){ state.cardOrder = cards.slice(); state.cardIndex = 0; }
  if(state.cardIndex >= state.cardOrder.length) state.cardIndex = 0;

  if(state.showFlashList){
    const list = document.createElement('div'); list.className='flashcard-list';
    const ids = getFlashcardIds();
    ids.forEach(id=>{ const item = TERMS.find(t=>t.id===id); if(!item) return; const row = document.createElement('div'); row.className='flashcard-list-row'; const chk = document.createElement('input'); chk.type='checkbox'; chk.className='remove-checkbox'; chk.value = id; const lbl = document.createElement('span'); lbl.textContent = item.term + ' — ' + (item.def.slice(0,120)) + '...'; row.appendChild(chk); row.appendChild(lbl); list.appendChild(row); });
    const removeBtn = document.createElement('button'); removeBtn.className='btn'; removeBtn.textContent='Remove Selected';
    removeBtn.addEventListener('click', ()=>{
      const toRemove = Array.from(list.querySelectorAll('.remove-checkbox:checked')).map(i=>i.value);
      if(!toRemove.length) return alert('No items selected');
      const ids = getFlashcardIds().filter(id=> !toRemove.includes(id));
      setFlashcardIds(ids);
      state.cardOrder = state.cardOrder.filter(c=> !toRemove.includes(c.id));
      state.cardIndex = 0;
      state.showFlashList = false;
      render();
    });
    root.appendChild(list);
    root.appendChild(removeBtn);
    return;
  }

  const card = state.cardOrder[state.cardIndex];
  if(!card){ state.cardOrder = cards.slice(); state.cardIndex = 0; render(); return; }

  const fc = document.createElement('div'); fc.className='flashcard';
  const front = document.createElement('div'); front.className='front'; front.innerHTML = `<strong>${card.term}</strong>`;
  const back = document.createElement('div'); back.className='back' ; back.style.display='none'; back.innerHTML = `<p>${card.def}</p>${card.examples && card.examples.length? '<p><em>Examples: '+card.examples.join('; ')+'</em></p>':''}`;
  fc.appendChild(front); fc.appendChild(back);

  let flipped = false;
  fc.addEventListener('click', ()=>{ flipped = !flipped; front.style.display = flipped ? 'none' : 'block'; back.style.display = flipped ? 'block' : 'none'; });
  root.appendChild(fc);

  const controls = document.createElement('div'); controls.className='controls-row';
  const known = document.createElement('button'); known.className='btn known'; known.textContent='Known';
  known.addEventListener('click', ()=>{
    // mark known (visual only); do not remove automatically
    card._known = !card._known;
    known.textContent = card._known ? 'Marked Known' : 'Known';
    render();
  });
  const again = document.createElement('button'); again.className='btn again'; again.textContent='Again';
  again.addEventListener('click', ()=>{
    state.cardIndex = (state.cardIndex + 1) % state.cardOrder.length;
    render();
  });
  const shuffle = document.createElement('button'); shuffle.className='btn'; shuffle.textContent='Shuffle';
  shuffle.addEventListener('click', ()=>{ state.cardOrder = state.cardOrder.sort(()=>Math.random()-0.5); state.cardIndex = 0; render(); });

  controls.appendChild(known); controls.appendChild(again); controls.appendChild(shuffle); root.appendChild(controls);
}

function makeQuestionFromPool(pool){ if(pool.length<4) return null; const correct = pool[Math.floor(Math.random()*pool.length)]; const others = pool.filter(p=>p.id!==correct.id).sort(()=>Math.random()-0.5).slice(0,3).map(o=>o.term); const opts = others.concat(correct.term).sort(()=>Math.random()-0.5); return {prompt: correct.def, options: opts, answer: correct.term}; }

// Quiz
function renderQuiz(root){
  const header=document.createElement('div'); header.className='view-header'; header.innerHTML='<h2>Quick Quiz</h2>';
  root.appendChild(header);

  // Controls when quiz not active
  if(!state.quizActive){
    const controls = document.createElement('div'); controls.className='quiz-controls';
    const sourceLabel = document.createElement('label'); sourceLabel.textContent='Source: ';
    const srcSelect = document.createElement('select'); srcSelect.className='small-input'; const opt1 = document.createElement('option'); opt1.value='glossary'; opt1.textContent='Full Glossary'; const opt2 = document.createElement('option'); opt2.value='flashcards'; opt2.textContent='Flashcard List'; srcSelect.appendChild(opt1); srcSelect.appendChild(opt2); srcSelect.value = state.quizSource;
    srcSelect.addEventListener('change',(e)=> state.quizSource = e.target.value);

    const countLabel = document.createElement('label'); countLabel.textContent='Questions: ';
    const countInput = document.createElement('input'); countInput.type='number'; countInput.min=1; countInput.max=50; countInput.value = state.quizCount; countInput.className='small-input'; countInput.addEventListener('change',(e)=> state.quizCount = Math.max(1,Math.min(50,Number(e.target.value)||1)));

    const startBtn = document.createElement('button'); startBtn.className='btn'; startBtn.textContent='Start Quiz';
    startBtn.addEventListener('click', ()=>{
      // build pool
      let pool = state.quizSource === 'flashcards' ? loadFlashcards() : TERMS.slice();
      if(pool.length < 4){ return alert('Need at least 4 items in the chosen source to build a multiple-choice quiz.'); }
      // create questions
      state.quizQuestions = [];
      const poolCopy = pool.slice();
      for(let i=0;i<state.quizCount;i++){
        const q = makeQuestionFromPool(poolCopy);
        if(!q) break;
        state.quizQuestions.push(q);
      }
      if(!state.quizQuestions.length) return alert('Could not generate quiz questions.');
      state.quizActive = true; state.quizIndex = 0; state.quizScore = 0; render();
    });

    controls.appendChild(sourceLabel); controls.appendChild(srcSelect);
    controls.appendChild(countLabel); controls.appendChild(countInput);
    controls.appendChild(startBtn);
    root.appendChild(controls);
    return;
  }

  // Quiz active: show current question
  const q = state.quizQuestions[state.quizIndex];
  if(!q){ state.quizActive = false; render(); return; }
  const qbox = document.createElement('div'); qbox.innerHTML = `<div><strong>Q ${state.quizIndex+1}/${state.quizQuestions.length}</strong></div><div style="margin-top:8px">${q.prompt}</div>`;
  const choices = document.createElement('div'); choices.className='quiz-choices';
  q.options.forEach(opt=>{ const b=document.createElement('button'); b.className='choice'; b.textContent=opt; b.addEventListener('click', ()=>{ const ok = opt===q.answer; b.style.borderColor = ok? 'var(--success)':'var(--danger)'; const msg = document.createElement('div'); msg.style.marginTop='8px'; msg.textContent = ok? 'Correct!':'Incorrect — answer: '+q.answer; qbox.appendChild(msg); if(ok) state.quizScore++; // disable choices
        Array.from(choices.querySelectorAll('button')).forEach(x=>x.disabled=true);
      } ); choices.appendChild(b); });
  qbox.appendChild(choices);
  const next = document.createElement('button'); next.className='btn'; next.textContent = state.quizIndex < state.quizQuestions.length-1 ? 'Next' : 'Finish';
  next.addEventListener('click', ()=>{ if(state.quizIndex < state.quizQuestions.length-1){ state.quizIndex++; render(); } else { alert('Quiz finished. Score: '+state.quizScore+' / '+state.quizQuestions.length); state.quizActive=false; render(); } });
  qbox.appendChild(next);
  root.appendChild(qbox);
}

function nextCard(total){ state.cardIndex = (state.cardIndex+1)%Math.max(1,total); render(); }

function markKnown(id){ // kept for backward compatibility; toggles known on the object in state.cardOrder
  const card = state.cardOrder.find(c=>c.id===id); if(card) { card._known = !card._known; render(); }
}

// Init theme from storage
(function(){ if(localStorage.getItem('ai.terms.theme')==='light') document.documentElement.classList.add('light'); init(); })();
