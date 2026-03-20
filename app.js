/* Minimal SPA for AI Terminology - Vanilla JS (expanded features: quiz controls, flashcard list management) */
const TERMS = [
  {id:'ml',term:'Machine Learning',def:'Algorithms that enable systems to learn from data and improve performance on tasks without explicit programming. Machine learning encompasses a variety of techniques that infer patterns, make predictions, and adapt as more data becomes available, and is used across industries for recommendation, forecasting, and automation.',examples:['Supervised learning, unsupervised learning, classification'],tags:['core','ml'], difficulty: 'Beginner'},
  {id:'dl',term:'Deep Learning',def:'A subset of machine learning that uses multi-layered neural networks to model complex patterns in large datasets. Deep learning excels at tasks like image recognition, speech synthesis, and natural language understanding by automatically learning hierarchical feature representations from raw input.',examples:['CNNs for images','RNNs for sequences'],tags:['core','dl'], difficulty: 'Beginner'},
  {id:'nn',term:'Neural Network',def:'A computational model composed of interconnected nodes (neurons) organized in layers that transform inputs into outputs through learned weights and nonlinear activations. Neural networks can approximate complex functions and form the basis of most modern deep learning systems.',examples:['Perceptron, MLP, CNN'],tags:['dl'], difficulty: 'Beginner'},
  {id:'llm',term:'Large Language Model',def:'A transformer-based language model trained on massive text corpora to generate, summarize, translate, or answer questions in natural language. LLMs capture statistical patterns of language and can be adapted to many downstream tasks through prompting or fine-tuning.',examples:['GPT, BERT, PaLM'],tags:['nlp','llm'], difficulty: 'Beginner'},
  {id:'transformer',term:'Transformer',def:'A neural architecture that relies on self-attention mechanisms to weight relationships between input elements, enabling efficient parallel processing of sequences. Transformers revolutionized NLP and have been extended to vision, audio, and multimodal tasks.',examples:['Attention mechanism, positional encodings'],tags:['architecture'], difficulty: 'Intermediate'},
  {id:'overfitting',term:'Overfitting',def:'When a model captures noise or idiosyncrasies in the training data rather than underlying patterns, resulting in poor generalization to new data. Overfitting is diagnosed when training performance is high but validation/test performance is significantly worse.',examples:['High train accuracy, low test accuracy'],tags:['ml'], difficulty: 'Beginner'},
  {id:'regularization',term:'Regularization',def:'Techniques used to constrain models and reduce overfitting by penalizing complexity or introducing noise during training. Common methods include weight penalties, dropout, early stopping, and data augmentation to encourage simpler, more generalizable solutions.',examples:['L2, dropout, data augmentation'],tags:['ml'], difficulty: 'Intermediate'},
  {id:'gradient_descent',term:'Gradient Descent',def:'An iterative optimization algorithm that updates model parameters by computing gradients of a loss function and moving parameters in the direction that reduces error. Variants like SGD, momentum, and Adam adjust learning dynamics for faster and more stable convergence.',examples:['SGD, Adam, momentum'],tags:['math','optimization'], difficulty: 'Advanced'},
  {id:'backprop',term:'Backpropagation',def:'A method for efficiently computing gradients of the loss with respect to neural network weights by applying the chain rule backward through the network layers. Backpropagation enables gradient-based optimization and is fundamental to training deep models.',examples:['Gradient flow through network layers'],tags:['dl'], difficulty: 'Advanced'},
  {id:'fine_tuning',term:'Fine-tuning',def:'Adapting a pre-trained model to a specific downstream task by continuing training on task-specific data, often with lower learning rates. Fine-tuning leverages learned representations to achieve high performance with less data and compute than training from scratch.',examples:['Task-specific finetune of an LLM'],tags:['transfer','llm'], difficulty: 'Intermediate'},
  {id:'inference',term:'Inference',def:'The process of using a trained model to make predictions on new, unseen data. Inference emphasizes runtime efficiency, latency, and resource constraints, especially when models are deployed to production or edge devices.',examples:['Run model to classify images or generate text'],tags:['core'], difficulty: 'Beginner'},
  {id:'tokenization',term:'Tokenization',def:'Converting raw text into discrete units (tokens) suitable for model processing. Tokenization strategies (word, subword, byte-pair) affect vocabulary size, handling of rare words, and model performance, and are integral to modern NLP pipelines.',examples:['WordPiece, BPE, byte-level'],tags:['nlp'], difficulty: 'Intermediate'},
  {id:'unsupervised',term:'Unsupervised Learning',def:'Learning patterns, structure, or representations from unlabeled data without explicit target outputs. Unsupervised methods include clustering, dimensionality reduction, and generative modeling to discover latent structure or compress information.',examples:['Clustering, PCA, autoencoders'],tags:['ml'], difficulty: 'Intermediate'},
  {id:'reinforcement',term:'Reinforcement Learning',def:'A learning paradigm where agents learn to make sequential decisions by interacting with an environment and receiving rewards. RL algorithms optimize policies to maximize cumulative reward and are used in control, robotics, and game-playing applications.',examples:['Q-learning, policy gradients, actor-critic'],tags:['ml','rl'], difficulty: 'Intermediate'},
  {id:'bias',term:'Bias (in ML)',def:'Systematic errors or prejudices in data, models, or evaluation that lead to unfair, skewed, or harmful outcomes for certain groups. Bias can originate from dataset collection, labeling, or model assumptions and requires careful measurement and mitigation.',examples:['Dataset imbalance, label bias'],tags:['ethics'], difficulty: 'Beginner'},
  {id:'perceptron',term:'Perceptron',def:'A simple linear binary classifier that computes a weighted sum of inputs and applies an activation to make a decision. Perceptrons are the earliest form of neural units and help illustrate how weight updates via learning algorithms can shape decision boundaries.',examples:['Single-layer perceptron for binary classification'],tags:['nn','history'], difficulty: 'Intermediate'},
  {id:'cnn',term:'Convolutional Neural Network',def:'A neural network architecture that uses convolutional layers to extract spatially local features from grid-like data (images). CNNs use weight sharing and pooling to be translation-invariant and have been foundational for computer vision breakthroughs.',examples:['Image classification, object detection'],tags:['dl','vision'], difficulty: 'Intermediate'},
  {id:'rnn',term:'Recurrent Neural Network',def:'A class of neural networks designed to process sequential data by maintaining internal state across time steps. RNN variants (LSTM, GRU) address vanishing gradients and are used for language modeling, time series, and sequence prediction tasks.',examples:['Language modeling, sequence labeling'],tags:['dl','sequence'], difficulty: 'Advanced'},
  {id:'attention',term:'Attention Mechanism',def:'A method that allows models to weight the importance of different parts of the input when producing each output, enabling flexible context-dependent computation. Attention underpins transformers and improves performance on tasks requiring long-range dependencies.',examples:['Scaled dot-product attention'],tags:['architecture'], difficulty: 'Intermediate'},
  {id:'embedding',term:'Embedding',def:'A dense vector representation that maps discrete objects (words, items, users) into continuous space where semantic or relational properties are encoded. Embeddings are learned to capture similarity and are used in search, recommendation, and language models.',examples:['Word2Vec, sentence embeddings'],tags:['nlp','representations'], difficulty: 'Intermediate'},
  {id:'feature_engineering',term:'Feature Engineering',def:'The process of transforming raw data into informative features that improve model performance. It includes normalization, encoding, aggregation, and domain-specific transformations and remains crucial when automated feature learning is limited.',examples:['One-hot encoding, scaling, derived features'],tags:['ml','data'], difficulty: 'Intermediate'},
  {id:'transfer_learning',term:'Transfer Learning',def:'Reusing knowledge from a model trained on one task to improve learning on a different but related task. Transfer learning reduces training time and data requirements by leveraging pre-trained representations, especially in image and language domains.',examples:['Using ImageNet pre-trained models for new tasks'],tags:['transfer'], difficulty: 'Intermediate'},
  {id:'hyperparameter',term:'Hyperparameter',def:'Configuration settings external to the model that govern training behavior (learning rate, batch size, regularization strength). Hyperparameters are selected via search or heuristics and significantly affect model convergence and performance.',examples:['Learning rate, batch size, number of layers'],tags:['ml','tuning'], difficulty: 'Intermediate'},
  {id:'loss',term:'Loss Function',def:'A mathematical function that quantifies the difference between a model\'s predictions and the ground truth; training minimizes this loss to improve performance. Choice of loss affects optimization behavior and aligns the model with task objectives.',examples:['Cross-entropy, MSE'],tags:['ml'], difficulty: 'Intermediate'},
  {id:'epoch',term:'Epoch',def:'One full pass through the entire training dataset during model training. Multiple epochs allow the model to iteratively refine parameters, but too many epochs can lead to overfitting if not regularized or validated properly.',examples:['Epochs used in training loops'],tags:['training'], difficulty: 'Intermediate'}
];

// Simple app state
const state = {view:'glossary',query:'',selected:null,cardIndex:0,cardOrder:[],showFlashList:false,quizActive:false,quizQuestions:[],quizIndex:0,quizScore:0,quizSource:'glossary',quizCount:5, difficultyFilter:'all', editingTerm:null};

// Utilities
const $ = sel => document.querySelector(sel);
const on = (el,ev,fn)=>el.addEventListener(ev,fn);

function getFlashcardIds(){ return JSON.parse(localStorage.getItem('ai.flashcards')||'[]'); }
function setFlashcardIds(ids){ localStorage.setItem('ai.flashcards', JSON.stringify(ids)); }
function loadFlashcards(){ const ids = getFlashcardIds(); return ids.map(id=> getAllTerms().find(t=>t.id===id)).filter(Boolean); }

function getUserTerms(){ return JSON.parse(localStorage.getItem('ai.userTerms')||'[]'); }
function setUserTerms(terms){ localStorage.setItem('ai.userTerms', JSON.stringify(terms)); }

function getAllTerms(){ return [...TERMS, ...getUserTerms()]; }

function init(){
  // Wire up UI
  on(document,'click',(e)=>{
    const nav = e.target.closest('[data-view]');
    if(nav){ state.view = nav.dataset.view; state.quizActive = false; render(); }
  });
  const searchEl = $('#search'); if(searchEl) searchEl.addEventListener('input', e=>{ state.query=e.target.value.toLowerCase(); render(); });
  const difficultyFilterEl = $('#difficultyFilter'); if(difficultyFilterEl) difficultyFilterEl.addEventListener('change', e=>{ state.difficultyFilter=e.target.value; render(); });
  const themeBtn = $('#themeToggle'); if(themeBtn) themeBtn.addEventListener('click', toggleTheme);
  render();
}

function toggleTheme(){ document.documentElement.classList.toggle('light'); localStorage.setItem('ai.terms.theme', document.documentElement.classList.contains('light')?'light':'dark'); }

function render(){
  const app = $('#app'); if(!app) return; app.innerHTML='';
  if(state.view==='glossary') renderGlossary(app);
  else if(state.view==='flashcards') renderFlashcards(app);
  else if(state.view==='quiz') renderQuiz(app);
  else if(state.view==='manage') renderManageTerms(app);
  // Update difficulty filter selection
  const difficultyFilterEl = $('#difficultyFilter');
  if(difficultyFilterEl) difficultyFilterEl.value = state.difficultyFilter;
  // Save difficulty filter to localStorage
  localStorage.setItem('ai.terms.difficultyFilter', state.difficultyFilter);
}

function filteredTerms(){
  let filtered = getAllTerms();
  if(state.query) {
    filtered = filtered.filter(t=> t.term.toLowerCase().includes(state.query) || t.def.toLowerCase().includes(state.query) || (t.tags||[]).join(' ').includes(state.query));
  }
  if(state.difficultyFilter !== 'all') {
    filtered = filtered.filter(t=> t.difficulty && t.difficulty.toLowerCase() === state.difficultyFilter);
  }
  return filtered;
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

    // Apply difficulty class for border color
    if(t.difficulty) {
      const cardElement = fragment.querySelector('.term-card');
      cardElement.classList.add(t.difficulty.toLowerCase());
    }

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
  const add = document.createElement('button'); add.className='btn btn-primary'; add.textContent='Add to flashcards'; add.addEventListener('click', ()=>{ const ids = getFlashcardIds(); if(!ids.includes(t.id)){ ids.push(t.id); setFlashcardIds(ids); add.textContent='✓ Added'; add.style.background = 'var(--success)'; add.style.color = '#042'; } });
  const promptInput = document.createElement('textarea'); promptInput.className='prompt-input'; promptInput.rows = 2; promptInput.value = `I'm new to AI. Tell me more about the AI term: ${t.term}`;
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

// Manage Terms View
function renderManageTerms(root){
  const header = document.createElement('div'); header.className='view-header'; header.innerHTML='<h2>Manage Terms</h2>';
  root.appendChild(header);

  // Import/Export buttons
  const importExport = document.createElement('div'); importExport.className='controls-row';
  const importBtn = document.createElement('button'); importBtn.className='btn'; importBtn.textContent='Import JSON';
  importBtn.addEventListener('click', () => {
    const input = document.createElement('input'); input.type = 'file'; input.accept = '.json';
    input.addEventListener('change', (e) => {
      const file = e.target.files[0];
      if(!file) return;
      const reader = new FileReader();
      reader.onload = (ev) => {
        try {
          const imported = JSON.parse(ev.target.result);
          if(!Array.isArray(imported)) throw new Error('Invalid format');
          const validTerms = imported.filter(t => t.id && t.term && t.def);
          if(!validTerms.length) throw new Error('No valid terms found');
          const existing = getUserTerms();
          const merged = [...existing, ...validTerms.filter(t => !existing.find(e => e.id === t.id))];
          setUserTerms(merged);
          alert(`Imported ${validTerms.length} terms.`);
          render();
        } catch(err) {
          alert('Import failed: ' + err.message);
        }
      };
      reader.readAsText(file);
    });
    input.click();
  });
  const exportBtn = document.createElement('button'); exportBtn.className='btn'; exportBtn.textContent='Export JSON';
  exportBtn.addEventListener('click', () => {
    const userTerms = getUserTerms();
    if(!userTerms.length) return alert('No user terms to export.');
    const blob = new Blob([JSON.stringify(userTerms, null, 2)], {type: 'application/json'});
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a'); a.href = url; a.download = 'ai-terms-user.json';
    a.click(); URL.revokeObjectURL(url);
  });
  importExport.appendChild(importBtn); importExport.appendChild(exportBtn);
  root.appendChild(importExport);

  // Add new term form
  const form = document.createElement('div'); form.className='manage-form';
  form.innerHTML = `
    <h3>Add New Term</h3>
    <div class="form-group">
      <label>ID</label>
      <input type="text" id="newId" placeholder="unique-id" required>
    </div>
    <div class="form-group">
      <label>Term</label>
      <input type="text" id="newTerm" placeholder="Term name" required>
    </div>
    <div class="form-group">
      <label>Definition</label>
      <textarea id="newDef" rows="3" placeholder="Definition" required></textarea>
    </div>
    <div class="form-group">
      <label>Examples (comma separated)</label>
      <input type="text" id="newExamples" placeholder="Example 1, Example 2">
    </div>
    <div class="form-group">
      <label>Tags (comma separated)</label>
      <input type="text" id="newTags" placeholder="tag1, tag2">
    </div>
    <div class="form-group">
      <label>Difficulty</label>
      <select id="newDifficulty">
        <option value="Beginner">Beginner</option>
        <option value="Intermediate">Intermediate</option>
        <option value="Advanced">Advanced</option>
      </select>
    </div>
    <button class="btn btn-primary" id="addTermBtn">Add Term</button>
  `;
  root.appendChild(form);

  // Track editing state
  let editingId = null;

  // Add term handler
  document.getElementById('addTermBtn').addEventListener('click', () => {
    const id = document.getElementById('newId').value.trim();
    const term = document.getElementById('newTerm').value.trim();
    const def = document.getElementById('newDef').value.trim();
    const examples = document.getElementById('newExamples').value.split(',').map(e => e.trim()).filter(Boolean);
    const tags = document.getElementById('newTags').value.split(',').map(t => t.trim()).filter(Boolean);
    const difficulty = document.getElementById('newDifficulty').value;
    
    if(!id || !term || !def) return alert('ID, Term, and Definition are required.');
    
    const userTerms = getUserTerms();
    
    if(editingId) {
      // Update existing term
      const idx = userTerms.findIndex(t => t.id === editingId);
      if(idx >= 0) userTerms[idx] = { id, term, def, examples, tags, difficulty };
      setUserTerms(userTerms);
      editingId = null;
      document.getElementById('addTermBtn').textContent = 'Add Term';
      alert('Term updated successfully!');
    } else {
      // Add new term
      const existingTerm = userTerms.find(t => t.id === id);
      if(existingTerm) {
        return alert('ID already exists in your custom terms. Please use a unique ID or edit the existing term.');
      }
      if(getAllTerms().find(t => t.id === id)) return alert('ID already exists in default terms. Please use a unique ID.');
      userTerms.push({ id, term, def, examples, tags, difficulty });
      setUserTerms(userTerms);
      alert('Term added successfully!');
    }
    render();
  });

  // List user terms
  const userTerms = getUserTerms();
  if(!userTerms.length){
    const empty = document.createElement('p'); empty.textContent = 'No custom terms yet. Add your own terms above or import from JSON.'; empty.className='empty-state';
    root.appendChild(empty);
    return;
  }

  const list = document.createElement('div'); list.className='manage-list';
  userTerms.forEach(t => {
    const item = document.createElement('div'); item.className='manage-item';
    item.innerHTML = `
      <div class="manage-item-header">
        <strong>${t.term}</strong>
        <span class="difficulty-badge ${t.difficulty.toLowerCase()}">${t.difficulty}</span>
      </div>
      <p>${t.def.substring(0, 100)}${t.def.length > 100 ? '...' : ''}</p>
      <div class="manage-item-actions">
        <button class="btn btn-edit" data-id="${t.id}">Edit</button>
        <button class="btn btn-delete" data-id="${t.id}">Delete</button>
      </div>
    `;
    list.appendChild(item);
  });
  root.appendChild(list);

  // Edit handlers
  list.querySelectorAll('.btn-edit').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.id;
      const term = userTerms.find(t => t.id === id);
      if(!term) return;
      
      document.getElementById('newId').value = term.id;
      document.getElementById('newTerm').value = term.term;
      document.getElementById('newDef').value = term.def;
      document.getElementById('newExamples').value = term.examples.join(', ');
      document.getElementById('newTags').value = term.tags.join(', ');
      document.getElementById('newDifficulty').value = term.difficulty;
      
      const addBtn = document.getElementById('addTermBtn');
      addBtn.textContent = 'Update Term';
      editingId = id;
    });
  });

  // Delete handlers
  list.querySelectorAll('.btn-delete').forEach(btn => {
    btn.addEventListener('click', () => {
      if(!confirm('Are you sure you want to delete this term?')) return;
      const id = btn.dataset.id;
      const filtered = userTerms.filter(t => t.id !== id);
      setUserTerms(filtered);
      render();
    });
  });
}

// Init theme and difficulty filter from storage
(function(){
  if(localStorage.getItem('ai.terms.theme')==='light') document.documentElement.classList.add('light');
  const savedFilter = localStorage.getItem('ai.terms.difficultyFilter');
  if(savedFilter) state.difficultyFilter = savedFilter;
  init();
})();
