/* Miro & Quick Notes — Vizuara NN + LLM series. Notes lecture descriptions/chapters se banaye; links sirf verified. */
window.MICRO_NOTES = {
 "zrKpz9-AZ_E": {
  "key": "NN1",
  "tldr": "Neuron = inputs × weights ka sum + bias; layer = kai neurons ek saath.",
  "flow": [
   "Inputs x",
   "Neuron (Σ x·w + b)",
   "Layer of neurons",
   "Loops se code"
  ],
  "points": [
   "Neuron ka output = har input × uska weight, sab jod do, phir bias add karo",
   "Layer mein har neuron ke apne weights aur apna bias hota hai",
   "Pehle loops se code, baad mein numpy se short karenge",
   "Sir ke whiteboard notes: 3 inputs wala neuron, 4 inputs wala neuron, 4 inputs → 3 neurons ki layer"
  ],
  "links": [
   {
    "label": "📁 Sir ke Whiteboard Notes + Code (Drive folder)",
    "url": "https://drive.google.com/drive/folders/1mGd0b_YPzWvIeToXAXoZAobNRzqM60Pd?usp=sharing",
    "kind": "official"
   }
  ],
  "chapters": [
   {
    "t": 0,
    "title": "Introduction"
   },
   {
    "t": 545,
    "title": "Coding a Neuron"
   },
   {
    "t": 785,
    "title": "Coding a Layer"
   },
   {
    "t": 1335,
    "title": "Coding using Loops"
   }
  ],
  "formula": "y = x1w1 + x2w2 + x3w3 + b"
 },
 "mK_PfqM88OY": {
  "key": "NN2",
  "tldr": "np.dot se neuron, layer aur batch ek line mein nikal aata hai.",
  "flow": [
   "Vector·Vector",
   "Vector·Matrix",
   "Matrix·Matrix",
   "np.dot = neuron/layer"
  ],
  "points": [
   "Dot product = same position wale numbers multiply karke jodna",
   "Ek neuron = inputs · weights + bias",
   "Poori layer = inputs matrix · weights matrix + biases",
   "Batch of data bhi ek hi np.dot se"
  ],
  "links": [],
  "chapters": [
   {
    "t": 0,
    "title": "Introduction"
   },
   {
    "t": 60,
    "title": "Dot Product Mathematics"
   },
   {
    "t": 984,
    "title": "Coding a neuron using np.dot"
   },
   {
    "t": 1186,
    "title": "Coding a layer using np.dot"
   },
   {
    "t": 1932,
    "title": "Coding a data batch using np.dot"
   }
  ],
  "formula": "output = np.dot(inputs, weights) + biases"
 },
 "NxwM_eI0Qvk": {
  "key": "NN3",
  "tldr": "Pehli layer ka output agli layer ka input ban jaata hai — bas stack karo.",
  "flow": [
   "Input",
   "Layer 1",
   "Layer 2",
   "Output"
  ],
  "points": [
   "Multi-layer network mein layers ek ke baad ek jud'ti hain",
   "Layer 1 output = np.dot(inputs, W1) + b1",
   "Layer 2 output = np.dot(layer1_out, W2) + b2",
   "Numpy se stacking simple hai"
  ],
  "links": [
   {
    "label": "🧑‍🏫 Sir ka Code (Drive)",
    "url": "https://drive.google.com/file/d/1se3rUBfOfphtqmKueWFE5wRY8dfx-BQr/view?usp=sharing",
    "kind": "official"
   }
  ],
  "chapters": [
   {
    "t": 0,
    "title": "Review of single layer code"
   },
   {
    "t": 215,
    "title": "Introduction to multiple layers"
   },
   {
    "t": 326,
    "title": "First layer calculations"
   },
   {
    "t": 468,
    "title": "Second layer calculations"
   },
   {
    "t": 616,
    "title": "Implementing layers in Python"
   },
   {
    "t": 747,
    "title": "Conclusion and next steps"
   }
  ]
 },
 "qFMpq46hEjE": {
  "key": "NN4",
  "tldr": "Dense Layer class: weights init + forward method; object banao aur layer use karo.",
  "flow": [
   "Dense_Layer(n_inputs, n_neurons)",
   "init weights",
   "forward(inputs)",
   "output"
  ],
  "points": [
   "Class = blueprint, instance = uska object, method = class ka function",
   "__init__ mein random weights aur zero biases ban'te hain",
   "forward() output = np.dot(inputs, weights) + biases",
   "Non-linear data kyun chahiye — linear model har pattern nahi pakad sakta"
  ],
  "links": [
   {
    "label": "🧑‍🏫 Sir ka Python Code (Drive)",
    "url": "https://drive.google.com/file/d/1se3rUBfOfphtqmKueWFE5wRY8dfx-BQr/view?usp=sharing",
    "kind": "official"
   }
  ],
  "chapters": [
   {
    "t": 0,
    "title": "Introduction"
   },
   {
    "t": 60,
    "title": "Why do we need non-linear input data?"
   },
   {
    "t": 357,
    "title": "Class, instance and methods in Python"
   },
   {
    "t": 690,
    "title": "Dense Layer class introduction"
   },
   {
    "t": 900,
    "title": "Weight initialization method"
   },
   {
    "t": 1070,
    "title": "Forward pass method"
   },
   {
    "t": 1140,
    "title": "Python code"
   }
  ]
 },
 "rtFpq608aEo": {
  "key": "NN5",
  "tldr": "axis batata hai kis direction mein sum; broadcasting se alag shape arrays jud jaate hain.",
  "flow": [
   "np.sum(axis, keepdims)",
   "Broadcasting rules",
   "Bias add karna"
  ],
  "points": [
   "axis=0 columns ka sum, axis=1 rows ka sum",
   "keepdims=True shape ko 2D rakhta hai taaki aage calculation aasaan ho",
   "Broadcasting: shapes right se compare karo, 1 ya equal ho toh chalega",
   "Bias vector har row (neuron output) mein broadcast hokar jud'ta hai"
  ],
  "links": [
   {
    "label": "🧑‍🏫 Sir ka Code (Drive)",
    "url": "https://drive.google.com/file/d/1se3rUBfOfphtqmKueWFE5wRY8dfx-BQr/view?usp=sharing",
    "kind": "official"
   }
  ],
  "chapters": [
   {
    "t": 0,
    "title": "Introduction"
   },
   {
    "t": 72,
    "title": "Array summation: axis and keepdims"
   },
   {
    "t": 435,
    "title": "Broadcasting rules in Python"
   },
   {
    "t": 982,
    "title": "Practical application"
   }
  ]
 },
 "SP372QpruDg": {
  "key": "NN6",
  "tldr": "ReLU negative ko 0 kar deta hai; Softmax outputs ko probabilities (sum=1) banata hai.",
  "flow": [
   "Layer output",
   "ReLU (hidden)",
   "Softmax (output)",
   "Class probabilities"
  ],
  "points": [
   "Activation function non-linearity laata hai, warna network sirf linear hota",
   "ReLU: max(0, x)",
   "Softmax: har value ka exp, phir total se divide",
   "2 layers + 2 activations ka forward pass code"
  ],
  "links": [
   {
    "label": "🧑‍🏫 Sir ka Code (Drive)",
    "url": "https://drive.google.com/file/d/1se3rUBfOfphtqmKueWFE5wRY8dfx-BQr/view?usp=sharing",
    "kind": "official"
   }
  ],
  "chapters": [
   {
    "t": 0,
    "title": "Last lecture recap"
   },
   {
    "t": 220,
    "title": "Activation functions introduction"
   },
   {
    "t": 568,
    "title": "ReLU activation function and it’s power"
   },
   {
    "t": 1060,
    "title": "Implementing ReLU Class in Python"
   },
   {
    "t": 1175,
    "title": "ReLU and Classification"
   },
   {
    "t": 1440,
    "title": "Softmax activation function"
   },
   {
    "t": 1806,
    "title": "Implementing Softmax Class in Python"
   },
   {
    "t": 2312,
    "title": "Coding a forward pass with 2 layers and 2 activations"
   }
  ],
  "formula": "ReLU(x) = max(0, x) ; softmax(zᵢ) = e^zᵢ / Σ e^zⱼ"
 },
 "r1cUcSgGbAI": {
  "key": "NN7",
  "tldr": "2-layer network ka poora forward pass: Dense → ReLU → Dense → Softmax.",
  "flow": [
   "Input",
   "Dense 1",
   "ReLU",
   "Dense 2",
   "Softmax",
   "Probabilities"
  ],
  "points": [
   "Network: 2 inputs, hidden layer (ReLU), 3 outputs (Softmax)",
   "Har step ka output agle step ka input",
   "Softmax ke baad outputs probabilities hote hain (sum ≈ 1)",
   "Loss abhi nahi — sirf forward pass"
  ],
  "links": [
   {
    "label": "🧑‍🏫 Sir ka Colab Notebook (Drive)",
    "url": "https://drive.google.com/file/d/1D9mPdUhW8N5pd6F5xlo2nAGwBQzfY6ip/view?usp=sharing",
    "kind": "official"
   }
  ],
  "chapters": [
   {
    "t": 0,
    "title": "Introduction and setup"
   },
   {
    "t": 130,
    "title": "Network architecture"
   },
   {
    "t": 261,
    "title": "Mathematical steps"
   },
   {
    "t": 368,
    "title": "Implementing dense layers"
   },
   {
    "t": 490,
    "title": "Adding ReLU activation"
   },
   {
    "t": 530,
    "title": "Implementing softmax"
   },
   {
    "t": 593,
    "title": "Forward pass execution"
   },
   {
    "t": 741,
    "title": "Analyzing output results"
   }
  ]
 },
 "QgfINhYPnH0": {
  "key": "NN8",
  "tldr": "Cross-entropy loss: sahi class ki probability jitni kam, loss utna zyada.",
  "flow": [
   "Softmax probs",
   "sahi class ki prob",
   "−log",
   "Average loss"
  ],
  "points": [
   "Loss batata hai model kitna galat hai",
   "Sahi class ki probability 1 ke paas → loss ~0",
   "Labels numbers ho ya one-hot, dono case ka code",
   "Clipping (1e-7) taaki log(0) = −∞ na aaye",
   "Accuracy bhi nikaali"
  ],
  "links": [
   {
    "label": "🧑‍🏫 Sir ka Colab Notebook (Drive)",
    "url": "https://drive.google.com/file/d/1D9mPdUhW8N5pd6F5xlo2nAGwBQzfY6ip/view?usp=sharing",
    "kind": "official"
   }
  ],
  "chapters": [
   {
    "t": 0,
    "title": "Classification loss intuition"
   },
   {
    "t": 375,
    "title": "Cross Entropy Loss introduction"
   },
   {
    "t": 820,
    "title": "Case 1: Class labels are just numbers"
   },
   {
    "t": 1257,
    "title": "Python code for Case 1"
   },
   {
    "t": 1420,
    "title": "Case 2: Class labels are one-hot encoded"
   },
   {
    "t": 1622,
    "title": "Python code for Case 2"
   },
   {
    "t": 1885,
    "title": "Clipping the data"
   },
   {
    "t": 1967,
    "title": "Implementing the Cross Entropy Loss Class in Python"
   },
   {
    "t": 2305,
    "title": "Forward pass with the cross entropy loss"
   },
   {
    "t": 2425,
    "title": "Accuracy"
   }
  ],
  "formula": "L = −log(p_correct)"
 },
 "WVFMxpTD09w": {
  "key": "NN9",
  "tldr": "Random weights try karna kaam nahi karta — isliye calculus (gradient) chahiye.",
  "flow": [
   "Random weights",
   "Random adjust",
   "Loss dekho",
   "Calculus ki zaroorat"
  ],
  "points": [
   "Strategy 1: randomly weights/biases chuno, best loss rakho",
   "Strategy 2: weights ko thoda-thoda randomly badlo",
   "Dono bahut slow aur unreliable",
   "Samajhdaari se direction chahiye → derivatives"
  ],
  "links": [],
  "chapters": [
   {
    "t": 0,
    "title": "Introducing Optimization"
   },
   {
    "t": 375,
    "title": "Strategy 1: Randomly select weights and biases"
   },
   {
    "t": 1000,
    "title": "Strategy 2: Randomly adjusting weights and biases"
   },
   {
    "t": 1508,
    "title": "Why we need calculus"
   }
  ]
 },
 "Utvna4t0NmA": {
  "key": "NN10",
  "tldr": "Derivative = slope; partial derivative = ek variable ke hisaab se; gradient = saare partials ka vector.",
  "flow": [
   "Derivative",
   "Partial derivative",
   "Gradient (∇)"
  ],
  "points": [
   "Derivative batata hai input badalne pe output kitna badlega",
   "Partial derivative: baaki variables constant maano",
   "Gradient loss ko kam karne ki direction batata hai (ulti direction)"
  ],
  "links": [],
  "chapters": [
   {
    "t": 0,
    "title": "Introduction"
   },
   {
    "t": 76,
    "title": "Derivatives"
   },
   {
    "t": 630,
    "title": "Partial Derivatives"
   },
   {
    "t": 1220,
    "title": "Gradient"
   },
   {
    "t": 1380,
    "title": "Lecture Summary"
   }
  ]
 },
 "_rVPkUag1YU": {
  "key": "NN11",
  "tldr": "Chain rule: judi hui functions ka derivative = har step ke derivative ka guna.",
  "flow": [
   "x",
   "f(x)",
   "g(f(x))",
   "dy/dx = dy/dg · dg/dx"
  ],
  "points": [
   "Network layers chain ki tarah judi hoti hain",
   "Car fuel example se intuition",
   "Backpropagation chain rule pe hi chalta hai"
  ],
  "links": [],
  "chapters": [
   {
    "t": 0,
    "title": "Introduction to chain rule"
   },
   {
    "t": 80,
    "title": "Concept of chained functions"
   },
   {
    "t": 196,
    "title": "Practical car fuel example"
   },
   {
    "t": 506,
    "title": "Deriving the chain rule formula"
   },
   {
    "t": 794,
    "title": "Solving complex chain examples"
   },
   {
    "t": 1106,
    "title": "Chain rule in neural networks"
   }
  ],
  "formula": "dz/dx = dz/dy · dy/dx"
 },
 "iE1lccrHfok": {
  "key": "NN12",
  "tldr": "Single neuron mein loss ka gradient weights aur bias tak chain rule se wapas laate hain.",
  "flow": [
   "Loss",
   "Output",
   "Neuron (Σ x·w + b)",
   "∂L/∂w, ∂L/∂b"
  ],
  "points": [
   "Backprop = output se input ki taraf gradients nikaalna",
   "Har weight ka gradient = chain ke saare derivatives ka product",
   "Whiteboard derivation + Python code",
   "Ye gradients optimizer weights update karne mein use karega"
  ],
  "links": [
   {
    "label": "🧑‍🏫 Sir ka Colab Notebook (Drive)",
    "url": "https://drive.google.com/file/d/1D9mPdUhW8N5pd6F5xlo2nAGwBQzfY6ip/view?usp=sharing",
    "kind": "official"
   },
   {
    "label": "🧑‍🏫 Sir ka Python Code (Drive)",
    "url": "https://drive.google.com/file/d/1303Htf85EnktcjqZjmfDLaBun0hj1F4s/view?usp=sharing",
    "kind": "official"
   }
  ],
  "chapters": []
 },
 "wLLuNyZM8Sw": {
  "key": "NN13",
  "tldr": "Ek poori layer ke liye backprop — har neuron ke weights aur biases ke gradients.",
  "flow": [
   "Loss",
   "Layer output",
   "Har neuron ke w, b",
   "Gradients"
  ],
  "points": [
   "Single neuron wala idea har neuron pe apply hota hai",
   "Whiteboard derivation phir code",
   "Layer ke gradients matrix form mein likhe ja sakte hain (agli lecture)"
  ],
  "links": [
   {
    "label": "🧑‍🏫 Sir ka Python Code (Drive)",
    "url": "https://drive.google.com/file/d/1fhD-TAJXAz-GaZickNOqiarN0OpOuyGY/view?usp=sharing",
    "kind": "official"
   }
  ],
  "chapters": []
 },
 "cuveqaYX1bw": {
  "key": "NN14",
  "tldr": "Matrices se poori layer aur poore batch ke gradients ek saath nikal jaate hain.",
  "flow": [
   "Single input gradient",
   "Matrix form",
   "Batch of inputs"
  ],
  "points": [
   "Loop ki jagah matrix multiply",
   "Single input ka loss gradient matrix form mein",
   "Batch mein gradients samples pe combine hote hain",
   "Code fast aur clean"
  ],
  "links": [],
  "chapters": [
   {
    "t": 0,
    "title": "Problem formulation"
   },
   {
    "t": 485,
    "title": "Matrix representation of loss gradient for single input"
   },
   {
    "t": 1232,
    "title": "Batch of inputs backpropagation"
   }
  ]
 },
 "sjbs-usnjIY": {
  "key": "NN15",
  "tldr": "Input ke gradients bhi chahiye, kyunki ek layer ka input pichhli layer ka output hai.",
  "flow": [
   "∂L/∂output",
   "∂L/∂input",
   "Pichhli layer",
   "...",
   "Shuru tak"
  ],
  "points": [
   "Backprop ko pichhe jaane ke liye input derivatives chahiye",
   "Chain rule se input gradients",
   "Matrix formulation + batch data",
   "Isse gradients layer-by-layer pichhe propagate hote hain"
  ],
  "links": [],
  "chapters": [
   {
    "t": 0,
    "title": "Problem formulation"
   },
   {
    "t": 433,
    "title": "Chain Rule"
   },
   {
    "t": 981,
    "title": "Matrix formulation"
   },
   {
    "t": 1278,
    "title": "Batch of input data"
   }
  ]
 },
 "UOgFWMLrWcA": {
  "key": "NN16",
  "tldr": "Dense layer ke backprop ke 3 building blocks: inputs, weights, biases ke gradients.",
  "flow": [
   "dL/dinputs",
   "dL/dweights",
   "dL/dbiases",
   "Code"
  ],
  "points": [
   "Layer class mein backward method banega",
   "dweights = inputsᵀ · dinputs (layer output gradient)",
   "dbiases = dinputs ka sum (samples pe)",
   "dinputs = dinputs · weightsᵀ"
  ],
  "links": [
   {
    "label": "🧑‍🏫 Sir ka Python Code (Drive)",
    "url": "https://drive.google.com/file/d/1wxqBhdYxNs61Dok70wVlGvfw2huexm2H/view?usp=sharing",
    "kind": "official"
   }
  ],
  "chapters": [
   {
    "t": 0,
    "title": "Problem formulation"
   },
   {
    "t": 564,
    "title": "Python code walkthrough"
   }
  ]
 },
 "PmqHkytaRSU": {
  "key": "NN17",
  "tldr": "ReLU ka backward: jahan input > 0 tha wahan gradient pass, warna 0.",
  "flow": [
   "dL/dReLU_out",
   "× (input > 0)",
   "dL/dReLU_in"
  ],
  "points": [
   "ReLU gradient: 1 agar x>0, 0 agar x≤0",
   "Negative inputs ka gradient aage nahi jaata",
   "Code mein mask bana ke multiply"
  ],
  "links": [
   {
    "label": "🧑‍🏫 Sir ka Python Code (Drive)",
    "url": "https://drive.google.com/file/d/1wxqBhdYxNs61Dok70wVlGvfw2huexm2H/view?usp=sharing",
    "kind": "official"
   }
  ],
  "chapters": [
   {
    "t": 0,
    "title": "Theoretical understanding"
   },
   {
    "t": 542,
    "title": "Python code walkthrough"
   }
  ]
 },
 "QXAmRT3mvFk": {
  "key": "NN18",
  "tldr": "Categorical cross-entropy ka softmax output ke respect mein derivative nikaalte hain.",
  "flow": [
   "Loss",
   "Softmax output",
   "dL/doutput"
  ],
  "points": [
   "Loss = −Σ y·log(p)",
   "Manual derivative calculation",
   "Practical example + Python code"
  ],
  "links": [
   {
    "label": "🧑‍🏫 Sir ka Python Code (Drive)",
    "url": "https://drive.google.com/file/d/1V1esjyPYtcKO7rMA3cAFDWyYm4rIHzrP/view?usp=sharing",
    "kind": "official"
   }
  ],
  "chapters": [
   {
    "t": 0,
    "title": "Problem formulation"
   },
   {
    "t": 128,
    "title": "Categorical Cross Entropy Loss Intro"
   },
   {
    "t": 342,
    "title": "Manual derivative calculation"
   },
   {
    "t": 995,
    "title": "Practical example"
   },
   {
    "t": 1318,
    "title": "Python code walkthrough"
   }
  ]
 },
 "LcnJXM-XcTE": {
  "key": "NN19",
  "tldr": "Softmax + cross-entropy combined derivative bahut simple: predicted − true.",
  "flow": [
   "Softmax + CCE",
   "Combined backprop",
   "dL/dz = ŷ − y"
  ],
  "points": [
   "Option 1: loss aur softmax ka alag-alag backprop",
   "Option 2: combined — simple aur stable",
   "Sir ka maths PDF derivation attached hai"
  ],
  "links": [
   {
    "label": "🧑‍🏫 Sir ka Python Code (Drive)",
    "url": "https://drive.google.com/file/d/19oB0CiusN7L11HUrf126TnmsjGuPjvb8/view?usp=sharing",
    "kind": "official"
   },
   {
    "label": "🧑‍🏫 Sir ka Maths Derivation PDF",
    "url": "https://drive.google.com/file/d/1q7sdJYx5BOiLAXbCqvsZxarJEv7txx9P/view?usp=sharing",
    "kind": "official"
   }
  ],
  "chapters": [
   {
    "t": 0,
    "title": "Problem formulation"
   },
   {
    "t": 208,
    "title": "Option 1: Separate backprop on loss and softmax"
   },
   {
    "t": 298,
    "title": "Option 2: Combined backprop on loss and softmax"
   },
   {
    "t": 840,
    "title": "Python code walkthrough"
   }
  ],
  "formula": "dL/dz = softmax_output − y_true"
 },
 "ea7njAlmKcY": {
  "key": "NN20",
  "tldr": "Poori backprop pipeline: Layer → ReLU → Softmax+Loss, ulta order mein backward.",
  "flow": [
   "Forward: Layer",
   "ReLU",
   "Softmax+Loss"
  ],
  "points": [
   "Backward: Softmax+Loss → ReLU → Layer",
   "3 classes, har ek mein forward aur backward method",
   "Backward mein gradients ulti direction mein flow hote hain",
   "Whiteboard pe visual pipeline"
  ],
  "links": [],
  "chapters": [
   {
    "t": 0,
    "title": "Visual introduction to backpropagation pipeline"
   },
   {
    "t": 610,
    "title": "Building block 1 - Layer class"
   },
   {
    "t": 962,
    "title": "Building block 2 - ReLU activation class"
   },
   {
    "t": 1122,
    "title": "Building block 3 - Softmax + loss class"
   }
  ]
 },
 "sPlBSyJeDqA": {
  "key": "NN21",
  "tldr": "Pichhli 8 lectures ka result: poora forward + backward pass ek code mein.",
  "flow": [
   "Input",
   "Forward pass",
   "Loss",
   "Backward pass",
   "Gradients"
  ],
  "points": [
   "Saare building blocks jodkar full pipeline code",
   "Forward mein outputs/inputs save karo backward ke liye",
   "Gradients milte hain jo optimizer use karega"
  ],
  "links": [
   {
    "label": "🧑‍🏫 Sir ka Python Code (Drive)",
    "url": "https://drive.google.com/file/d/1CgpgtQZ2NTmUi0RbrgBkiYcp9xh4zSoP/view?usp=sharing",
    "kind": "official"
   }
  ],
  "chapters": [
   {
    "t": 0,
    "title": "Introduction and problem setup"
   },
   {
    "t": 152,
    "title": "Python code walkthrough"
   }
  ]
 },
 "N9rKiaiStAI": {
  "key": "NN22",
  "tldr": "Gradient descent: weights ko gradient ki ulti direction mein learning rate se update karo.",
  "flow": [
   "Gradients",
   "w = w − lr · dw",
   "Loss kam"
  ],
  "points": [
   "Learning rate step ka size decide karta hai",
   "lr bahut bada → overshoot; bahut chhota → slow",
   "Local minima mein phas sakte hain"
  ],
  "links": [
   {
    "label": "🧑‍🏫 Sir ka Code (Drive)",
    "url": "https://drive.google.com/file/d/1GZkQR7w89IwdwJMBaMZkxQZfi-1u3w8-/view?usp=sharing",
    "kind": "official"
   }
  ],
  "chapters": [
   {
    "t": 0,
    "title": "Gradient Descent Introduction"
   },
   {
    "t": 530,
    "title": "Python code walkthrough"
   },
   {
    "t": 1310,
    "title": "Local minima and effect of learning rate"
   }
  ],
  "formula": "w = w − η · ∂L/∂w"
 },
 "JgswWWIsAXU": {
  "key": "NN23",
  "tldr": "Learning rate decay: shuru mein bade steps, baad mein chhote — stable convergence.",
  "flow": [
   "Fixed lr problems",
   "Decay formula",
   "lr dheere kam",
   "Better training"
  ],
  "points": [
   "Fixed lr se loss minimum ke aas-paas bounce karta hai",
   "Decay se lr har step/epoch pe kam hota hai",
   "Visual results video mein"
  ],
  "links": [
   {
    "label": "🧑‍🏫 Sir ka Python Code (Drive)",
    "url": "https://drive.google.com/file/d/1kKVE2iQA9wH_dQOSFgFr6fYzg4gsrWF5/view?usp=sharing",
    "kind": "official"
   }
  ],
  "chapters": [
   {
    "t": 0,
    "title": "Problems with fixed learning rate"
   },
   {
    "t": 197,
    "title": "Learning Rate Decay Formula"
   },
   {
    "t": 517,
    "title": "Python Code walkthrough"
   },
   {
    "t": 1016,
    "title": "Visual results through video"
   }
  ],
  "formula": "lr = lr₀ / (1 + decay · iteration)"
 },
 "hYZc1Z8jRiw": {
  "key": "NN24",
  "tldr": "Momentum: pichhle updates ki \"speed\" yaad rakhta hai, training tez aur smooth.",
  "flow": [
   "Gradient",
   "Velocity = β·v − lr·dw",
   "w = w + v"
  ],
  "points": [
   "Momentum local minima/flat areas se nikalne mein madad",
   "Ball downhill roll karne jaisi intuition",
   "β usually ~0.9"
  ],
  "links": [
   {
    "label": "🧑‍🏫 Sir ka Python Code (Drive)",
    "url": "https://drive.google.com/file/d/1kKVE2iQA9wH_dQOSFgFr6fYzg4gsrWF5/view?usp=sharing",
    "kind": "official"
   }
  ],
  "chapters": [
   {
    "t": 0,
    "title": "Momentum concept"
   },
   {
    "t": 444,
    "title": "Momentum mathematics"
   },
   {
    "t": 745,
    "title": "Python Code walkthrough"
   },
   {
    "t": 1366,
    "title": "Visual results through video"
   }
  ],
  "formula": "v = β·v − η·dw ; w = w + v"
 },
 "xqtHOPHp7hA": {
  "key": "NN25",
  "tldr": "Adagrad: har parameter ka apna step size — zyada update hue weights ka lr kam.",
  "flow": [
   "Gradient² accumulate",
   "Per-parameter lr",
   "Update"
  ],
  "points": [
   "Rare features ke liye bade steps",
   "Problem: accumulated sum badhta jaata hai, lr ~0 ho sakta hai",
   "Whiteboard + code + visual"
  ],
  "links": [
   {
    "label": "🧑‍🏫 Sir ka Code (Drive)",
    "url": "https://drive.google.com/file/d/1XP6nB3j6CEZKoUdmyS4ACt94MKgVGl31/view?usp=sharing",
    "kind": "official"
   }
  ],
  "chapters": [
   {
    "t": 0,
    "title": "Adagrad concept: individual step sizes"
   },
   {
    "t": 684,
    "title": "Adagrad mathematics"
   },
   {
    "t": 1138,
    "title": "Adagrad practical demonstration"
   },
   {
    "t": 1433,
    "title": "Python Code walkthrough"
   },
   {
    "t": 2213,
    "title": "Visual results through video"
   }
  ],
  "formula": "w = w − η / (√G + ε) · dw"
 },
 "WFbBbWYrcuI": {
  "key": "NN26",
  "tldr": "RMSProp: Adagrad ka fix — gradient squares ka moving average, lr zero nahi hota.",
  "flow": [
   "Adagrad problem",
   "Exponential moving avg",
   "RMSProp update"
  ],
  "points": [
   "Purane gradient squares dheere bhool jaata hai",
   "Learning rate bahut chhota nahi hota",
   "Whiteboard + code + visual"
  ],
  "links": [
   {
    "label": "🧑‍🏫 Sir ka Code (Drive)",
    "url": "https://drive.google.com/file/d/1XP6nB3j6CEZKoUdmyS4ACt94MKgVGl31/view?usp=sharing",
    "kind": "official"
   }
  ],
  "chapters": [
   {
    "t": 0,
    "title": "RMSProp and Adagrad"
   },
   {
    "t": 326,
    "title": "RMSProp mathematics"
   },
   {
    "t": 535,
    "title": "RMSProp practical demonstration"
   },
   {
    "t": 857,
    "title": "Python Code walkthrough"
   },
   {
    "t": 1824,
    "title": "Visual results through video"
   }
  ]
 },
 "7e0nX6WpnDM": {
  "key": "NN27",
  "tldr": "Adam = Momentum + RMSProp — modern ML ka sabse common optimizer.",
  "flow": [
   "Gradient descent, Momentum & RMSProp",
   "ADAM concept & maths",
   "Code",
   "Visual results"
  ],
  "points": [
   "Dono ke fayde combine",
   "Har parameter ka adaptive lr + momentum",
   "Whiteboard + code + visual results"
  ],
  "links": [
   {
    "label": "🧑‍🏫 Sir ka Code (Drive)",
    "url": "https://drive.google.com/file/d/1LrRdrFMf4j3rgfnt9HxCYXSrJIi24TEw/view?usp=sharing",
    "kind": "official"
   }
  ],
  "chapters": [
   {
    "t": 0,
    "title": "Gradient descent, Momentum and RMSProp"
   },
   {
    "t": 878,
    "title": "ADAM concept"
   },
   {
    "t": 1128,
    "title": "ADAM mathematics"
   },
   {
    "t": 1360,
    "title": "Neural network architecture"
   },
   {
    "t": 1483,
    "title": "Python Code implementation"
   },
   {
    "t": 2463,
    "title": "Visual results through video"
   }
  ]
 },
 "CaFMTvAy38Q": {
  "key": "NN28",
  "tldr": "100 min mein poora NN from scratch: layers, activations, loss, backprop, optimizers, training.",
  "flow": [
   "Layers",
   "ReLU/Softmax",
   "Cross-entropy",
   "Backprop",
   "Optimizer",
   "Train",
   "Plot"
  ],
  "points": [
   "Koi ML library nahi, sab numpy mein",
   "Classification problem solve",
   "Forward + backward + optimizer loop",
   "Result visualize"
  ],
  "links": [
   {
    "label": "🧑‍🏫 Sir ka Code (Drive)",
    "url": "https://drive.google.com/file/d/12smc_dRmc9Dtc03srs6WQDVDdQSIk2SD/view?usp=sharing",
    "kind": "official"
   }
  ],
  "chapters": [
   {
    "t": 0,
    "title": "Table of Contents"
   },
   {
    "t": 136,
    "title": "Problem Description"
   },
   {
    "t": 365,
    "title": "Layers architecture"
   },
   {
    "t": 882,
    "title": "Layers forward pass"
   },
   {
    "t": 1476,
    "title": "Layers backward pass"
   },
   {
    "t": 2580,
    "title": "Activation functions introduction"
   },
   {
    "t": 2766,
    "title": "ReLU forward and backward pass"
   },
   {
    "t": 3115,
    "title": "Softmax forward pass"
   },
   {
    "t": 3648,
    "title": "Cross entropy loss forward pass"
   },
   {
    "t": 4456,
    "title": "Combined softmax-loss backward pass"
   },
   {
    "t": 4825,
    "title": "Optimisers"
   },
   {
    "t": 5723,
    "title": "Train the entire neural network"
   },
   {
    "t": 6014,
    "title": "Visualising the results"
   }
  ]
 },
 "Fxi1EsylW7s": {
  "key": "NN29",
  "tldr": "Training loss kam hona kaafi nahi — test data pe sahi prediction = generalization.",
  "flow": [
   "Train",
   "Test",
   "Overfitting?",
   "Prevent"
  ],
  "points": [
   "Overfitting: train pe achha, naye data pe kharab",
   "Model data yaad kar leta hai, seekhta nahi",
   "Prevent: regularization, dropout, zyada data, early stop"
  ],
  "links": [
   {
    "label": "🧑‍🏫 Sir ka Code (Drive)",
    "url": "https://drive.google.com/file/d/1g8-dJS_m6nch_84NRB_8B88VIYEd2GL8/view?usp=sharing",
    "kind": "official"
   }
  ],
  "chapters": [
   {
    "t": 0,
    "title": "Importance of generalisation"
   },
   {
    "t": 337,
    "title": "Good vs Poor generalisation"
   },
   {
    "t": 420,
    "title": "Overfitting"
   },
   {
    "t": 710,
    "title": "Python code walkthrough"
   },
   {
    "t": 948,
    "title": "How to prevent overfitting?"
   }
  ]
 },
 "FZ3-y8yyAKo": {
  "key": "NN30",
  "tldr": "Validation set se hyperparameters tune karo; k-fold mein data k parts mein baant ke rotate karo.",
  "flow": [
   "Train / Validation / Test",
   "k-fold CV",
   "Data leakage se bacho"
  ],
  "points": [
   "Test vs validation: validation tuning ke liye, test final check",
   "k-fold: har fold ek baar validation banta hai",
   "Data leakage = test info training mein ghus jaana"
  ],
  "links": [],
  "chapters": [
   {
    "t": 0,
    "title": "Overfitting review"
   },
   {
    "t": 80,
    "title": "Hyperparameter tuning"
   },
   {
    "t": 235,
    "title": "Testing vs Validation data"
   },
   {
    "t": 334,
    "title": "K-fold cross validation"
   },
   {
    "t": 633,
    "title": "Data leakage"
   }
  ]
 },
 "tZA5nVMITeM": {
  "key": "NN31",
  "tldr": "Regularization loss mein weights ki penalty jodta hai — model simple rehta hai, overfit kam.",
  "flow": [
   "Loss + λ·penalty",
   "Forward",
   "Backward",
   "Less overfit"
  ],
  "points": [
   "L1 =",
   "w",
   "ka sum (sparse weights), L2 = w² ka sum",
   "λ penalty ki strength",
   "Forward aur backward dono mein regularization term",
   "Zyada training data ke saath compare"
  ],
  "links": [],
  "chapters": [
   {
    "t": 0,
    "title": "Need for regularization"
   },
   {
    "t": 518,
    "title": "L1 and L2 regularization"
   },
   {
    "t": 788,
    "title": "Regularization: forward pass"
   },
   {
    "t": 866,
    "title": "Regularization: backward pass"
   },
   {
    "t": 1128,
    "title": "Python code walkthrough"
   },
   {
    "t": 2240,
    "title": "Increasing training data with regularization"
   }
  ]
 },
 "tkvlspCbLqo": {
  "key": "NN32",
  "tldr": "Dropout: training mein randomly kuch neurons off — network kisi ek neuron pe depend nahi karta.",
  "flow": [
   "Random neurons off (train)",
   "Robust network",
   "Test mein sab on"
  ],
  "points": [
   "Dropout rate = kitne % neurons off",
   "Binomial distribution se mask",
   "Testing mein dropout off (scaling)",
   "Backward pass mein bhi same mask"
  ],
  "links": [],
  "chapters": [
   {
    "t": 0,
    "title": "What is dropout?"
   },
   {
    "t": 483,
    "title": "Dropout layer and binomial distribution"
   },
   {
    "t": 726,
    "title": "Dropout layers on testing data"
   },
   {
    "t": 1044,
    "title": "Dropout layer backward pass"
   },
   {
    "t": 1163,
    "title": "Python code walkthrough"
   },
   {
    "t": 1868,
    "title": "Visual demo of training with dropout"
   }
  ]
 },
 "adEmo0Lqsto": {
  "key": "NN33",
  "tldr": "Fashion MNIST: kapdon ki images classify karna — Keras se NN banao, train aur test karo.",
  "flow": [
   "Dataset",
   "Train/Val/Test",
   "Architecture",
   "Loss+Optimizer",
   "Train",
   "Test"
  ],
  "points": [
   "10 classes ke clothing images",
   "Validation data se monitor",
   "Loss function aur optimizer set",
   "Naye data pe testing"
  ],
  "links": [
   {
    "label": "🧑‍🏫 Sir ka Colab Notebook (Drive)",
    "url": "https://drive.google.com/file/d/1u3yDYuhY1VbkKN7eXLXXlf050xKR3R9L/view?usp=sharing",
    "kind": "official"
   }
  ],
  "chapters": [
   {
    "t": 0,
    "title": "Fashion MNIST Dataset introduction"
   },
   {
    "t": 310,
    "title": "Training and testing data"
   },
   {
    "t": 689,
    "title": "Validation data"
   },
   {
    "t": 1078,
    "title": "Building the neural network architecture"
   },
   {
    "t": 1859,
    "title": "Implementing loss function and optimizer"
   },
   {
    "t": 1978,
    "title": "Training the neural network"
   },
   {
    "t": 2336,
    "title": "Testing on new dataset"
   }
  ]
 },
 "UdvpeR6-IM0": {
  "key": "NN34",
  "tldr": "California Housing: regression — ghar ki price predict karna TensorFlow se.",
  "flow": [
   "Dataset",
   "Standardize",
   "NN architecture",
   "Train",
   "Test"
  ],
  "points": [
   "Regression = number predict (classification nahi)",
   "Standardizing se features same scale pe",
   "Train, test, validation split"
  ],
  "links": [
   {
    "label": "🧑‍🏫 Sir ka Colab Notebook (Drive)",
    "url": "https://drive.google.com/file/d/1PtHp1FrJcwrJu35ZW3vaUdz3oxBMDlaH/view?usp=sharing",
    "kind": "official"
   }
  ],
  "chapters": [
   {
    "t": 0,
    "title": "California Housing Dataset introduction"
   },
   {
    "t": 490,
    "title": "Training, testing and validation data"
   },
   {
    "t": 839,
    "title": "Standardizing the dataset"
   },
   {
    "t": 1120,
    "title": "Building the neural network architecture"
   },
   {
    "t": 1342,
    "title": "Training the neural network"
   },
   {
    "t": 1667,
    "title": "Testing on new dataset"
   }
  ]
 },
 "QkFUUfLxd4o": {
  "key": "NN35",
  "tldr": "Poori NN series ka 20-min summary: layers, activations, loss, backprop, optimizers, testing, projects.",
  "flow": [
   "Layers & forward",
   "Activations",
   "Loss",
   "Backprop",
   "Optimizers",
   "Train",
   "Test & regularize"
  ],
  "points": [
   "Revision ke liye best video",
   "Problem description se training tak flow",
   "Testing aur regularization",
   "Hands-on projects recap"
  ],
  "links": [
   {
    "label": "🧑‍🏫 Sir ka Colab Notebook (Drive)",
    "url": "https://drive.google.com/file/d/1Q82zXpPsNEM54N3Z41Y5guFvooJPahu9/view?usp=sharing",
    "kind": "official"
   },
   {
    "label": "🧑‍🏫 Sir ka Hands-on Project Code (TensorFlow)",
    "url": "https://drive.google.com/file/d/1OCu5Ky58ETrrMlkdgrVGaXgn9GghZDxJ/view?usp=sharing",
    "kind": "official"
   }
  ],
  "chapters": [
   {
    "t": 0,
    "title": "Introduction to summary"
   },
   {
    "t": 68,
    "title": "Playlist table of contents"
   },
   {
    "t": 192,
    "title": "Problem description"
   },
   {
    "t": 242,
    "title": "Layers and forward pass"
   },
   {
    "t": 482,
    "title": "Activation functions"
   },
   {
    "t": 576,
    "title": "Loss functions"
   },
   {
    "t": 660,
    "title": "Optimizers"
   },
   {
    "t": 883,
    "title": "Training the network"
   },
   {
    "t": 911,
    "title": "Testing and regularization"
   },
   {
    "t": 1093,
    "title": "Hands-on projects"
   }
  ]
 },
 "Xpr8D6LeAtw": {
  "key": "LLM1",
  "tldr": "Series intro: LLM banana seekhenge — basics → pretraining → finetuning.",
  "flow": [
   "NLP evolution",
   "GenAI apps",
   "Course outline",
   "Goals"
  ],
  "points": [
   "Chatbots ka evolution",
   "Open vs closed source models",
   "Course ka reference: Raschka ki \"Build a LLM from Scratch\""
  ],
  "links": [],
  "chapters": [
   {
    "t": 0,
    "title": "Introduction to the series"
   },
   {
    "t": 194,
    "title": "Evolution of NLP chatbots"
   },
   {
    "t": 393,
    "title": "Open vs closed source models"
   },
   {
    "t": 487,
    "title": "Generative AI applications"
   },
   {
    "t": 535,
    "title": "AI job market growth"
   },
   {
    "t": 608,
    "title": "Limitations of current courses"
   },
   {
    "t": 740,
    "title": "Course reference and outline"
   },
   {
    "t": 855,
    "title": "Final course goals"
   }
  ]
 },
 "3dWzNZXA8DY": {
  "key": "LLM2",
  "tldr": "LLM = bahut bade data pe train hua model; secret sauce = Transformer.",
  "flow": [
   "LLM kya hai",
   "\"Large\" kyun",
   "Purane NLP vs LLM",
   "Transformers",
   "Applications"
  ],
  "points": [
   "\"Large\" = parameters aur training data dono bade",
   "Purane NLP models task-specific the",
   "LLM vs GenAI vs DL vs ML vs AI ka relation"
  ],
  "links": [],
  "chapters": [
   {
    "t": 0,
    "title": "Objectives of the lecture"
   },
   {
    "t": 125,
    "title": "What are Large Language Models (LLMs)"
   },
   {
    "t": 405,
    "title": "Why “Large” Language Models?"
   },
   {
    "t": 706,
    "title": "LLMs vs Earlier NLP Models"
   },
   {
    "t": 862,
    "title": "LLM Secret Sauce"
   },
   {
    "t": 1076,
    "title": "LLM vs GenAI vs DL vs ML vs AI"
   },
   {
    "t": 1547,
    "title": "Applications of LLMs"
   }
  ]
 },
 "-bsa3fCNGg4": {
  "key": "LLM3",
  "tldr": "LLM 2 stages mein banta hai: pretraining (general knowledge) → finetuning (specific task).",
  "flow": [
   "Raw text",
   "Pretraining",
   "Base LLM",
   "Finetuning",
   "Task LLM"
  ],
  "points": [
   "Pretraining: next-word prediction, unlabeled data",
   "Finetuning: labeled data pe specific kaam",
   "LLM banane ke steps ka overview"
  ],
  "links": [
   {
    "label": "📄 arXiv paper",
    "url": "https://arxiv.org/pdf/2005.14165",
    "kind": "ref"
   }
  ],
  "chapters": [
   {
    "t": 0,
    "title": "Introduction and quick recap"
   },
   {
    "t": 101,
    "title": "Pretraining"
   },
   {
    "t": 608,
    "title": "Finetuning"
   },
   {
    "t": 1334,
    "title": "Steps for building an LLM"
   }
  ]
 },
 "NLn4eetGmf8": {
  "key": "LLM4",
  "tldr": "Transformer attention se sequence ke har word ka context samajhta hai; BERT aur GPT dono transformer-based.",
  "flow": [
   "Input",
   "Transformer (attention)",
   "Output"
  ],
  "points": [
   "Simplified transformer architecture",
   "Attention ka basic idea",
   "BERT = encoder style, GPT = decoder style",
   "Transformer vs LLM ka difference"
  ],
  "links": [],
  "chapters": [
   {
    "t": 0,
    "title": "Introduction"
   },
   {
    "t": 128,
    "title": "Transformer basics"
   },
   {
    "t": 333,
    "title": "Simplified transformer architecture"
   },
   {
    "t": 1257,
    "title": "A note on attention"
   },
   {
    "t": 1540,
    "title": "BERT and GPT"
   },
   {
    "t": 1881,
    "title": "Difference between transformers and LLMs"
   }
  ]
 },
 "xbaYCf2FHSY": {
  "key": "LLM5",
  "tldr": "GPT-3 autoregressive next-word prediction se pretrain hota hai; zero-shot/few-shot aur emergent behaviour dikhata hai.",
  "flow": [
   "Transformers",
   "GPT",
   "GPT-2",
   "GPT-3",
   "GPT-4"
  ],
  "points": [
   "Zero-shot = bina example, few-shot = kuch examples",
   "Pretraining autoregressive + unsupervised",
   "Emergent behaviour: bade model mein naye abilities"
  ],
  "links": [],
  "chapters": [
   {
    "t": 0,
    "title": "Introduction and recap"
   },
   {
    "t": 80,
    "title": "Transformers, GPT, GPT-2, GPT-3 and GPT-4"
   },
   {
    "t": 590,
    "title": "Zero Shot vs Few Shot learning"
   },
   {
    "t": 1098,
    "title": "Datasets for GPT pre-training"
   },
   {
    "t": 1636,
    "title": "Next word prediction"
   },
   {
    "t": 2291,
    "title": "Emergent behaviour"
   },
   {
    "t": 2539,
    "title": "Recap of lecture"
   }
  ]
 },
 "z9fgKz1Drlc": {
  "key": "LLM6",
  "tldr": "Roadmap: Stage 1 LLM basics/building blocks → Stage 2 pretraining → Stage 3 finetuning.",
  "flow": [
   "Stage 1: Building blocks",
   "Stage 2: Pre-training",
   "Stage 3: Fine-tuning"
  ],
  "points": [
   "Data prep, attention, architecture = stage 1",
   "Loss, training loop, decoding = stage 2",
   "Classification + instruction finetuning = stage 3"
  ],
  "links": [],
  "chapters": [
   {
    "t": 0,
    "title": "Roadmap and introduction"
   },
   {
    "t": 147,
    "title": "Stage 1: Building blocks"
   },
   {
    "t": 442,
    "title": "Stage 2: Pre-training"
   },
   {
    "t": 562,
    "title": "Stage 3: Fine-tuning"
   },
   {
    "t": 735,
    "title": "Lecture recap and next steps"
   }
  ]
 },
 "rsy5Ragmso8": {
  "key": "LLM7",
  "tldr": "Tokenizer text ko tokens mein todta hai, phir har token ko ek ID deta hai.",
  "flow": [
   "Text",
   "Tokens",
   "Token IDs",
   "(model)"
  ],
  "points": [
   "Regex se split, punctuation alag",
   "Vocabulary = token → ID mapping",
   "Special tokens jaise <",
   "unk",
   ">, <endoftext>",
   "Simple tokenizer class encode/decode"
  ],
  "links": [
   {
    "label": "🧑‍🏫 Sir ka Code (Drive)",
    "url": "https://drive.google.com/file/d/1_lgiXKLwsQEg0t4ziei9cWf9Zl91HXcH/view?usp=sharing",
    "kind": "official"
   }
  ],
  "chapters": [
   {
    "t": 0,
    "title": "Lecture goals"
   },
   {
    "t": 168,
    "title": "2 steps of tokenisation"
   },
   {
    "t": 442,
    "title": "Importing the dataset"
   },
   {
    "t": 763,
    "title": "Tokenising the text"
   },
   {
    "t": 1458,
    "title": "Converting tokens into token IDs"
   },
   {
    "t": 1893,
    "title": "Simple Tokenizer class in Python"
   },
   {
    "t": 2613,
    "title": "Special Context Tokens"
   },
   {
    "t": 3513,
    "title": "Additional context tokens"
   },
   {
    "t": 3757,
    "title": "Lecture recap"
   }
  ]
 },
 "fKd8s29e-l4": {
  "key": "LLM8",
  "tldr": "BPE common character pairs ko jodta-jodta subwords banata hai — GPT ka tokenizer; tiktoken use.",
  "flow": [
   "Text",
   "Subword tokens",
   "Token IDs"
  ],
  "points": [
   "Word tokenizer: unknown words problem",
   "Character tokenizer: sequence bahut lambi",
   "BPE: frequent pairs merge",
   "tiktoken library se BPE"
  ],
  "links": [
   {
    "label": "🧑‍🏫 Sir ka Code (Drive)",
    "url": "https://drive.google.com/file/d/1ukW7sNpd_4UxI6wKx27Q4fjX3pe6vzta/view?usp=sharing",
    "kind": "official"
   },
   {
    "label": "💻 tiktoken (GPT tokenizer)",
    "url": "https://github.com/openai/tiktoken",
    "kind": "ref"
   }
  ],
  "chapters": [
   {
    "t": 0,
    "title": "Why we need Byte Pair Encoder (BPE)"
   },
   {
    "t": 175,
    "title": "Word and character level tokenizers"
   },
   {
    "t": 697,
    "title": "Sub-word tokenization"
   },
   {
    "t": 965,
    "title": "Byte Pair Encoder (BPE) Algorithm"
   },
   {
    "t": 1293,
    "title": "BPE for Large Language Models"
   },
   {
    "t": 1362,
    "title": "BPE practical demonstration"
   },
   {
    "t": 2451,
    "title": "Implementing BPE in Python"
   },
   {
    "t": 2867,
    "title": "Key takeaways"
   }
  ]
 },
 "iQZFH8dr2yI": {
  "key": "LLM9",
  "tldr": "Sliding window se input-target pairs: target = input se ek token aage shift.",
  "flow": [
   "Text tokens",
   "Sliding window",
   "Input [t1..tn]",
   "Target [t2..tn+1]"
  ],
  "points": [
   "Context size = ek input mein kitne tokens",
   "Stride = window kitna aage sarakti hai",
   "DataLoader batches banata hai",
   "Batch size se parallel training"
  ],
  "links": [
   {
    "label": "🧑‍🏫 Sir ka Code (Drive)",
    "url": "https://drive.google.com/file/d/1srG6CyM0dWArPVAumNIJCFDskFrC1COn/view?usp=sharing",
    "kind": "official"
   }
  ],
  "chapters": [
   {
    "t": 0,
    "title": "Introduction"
   },
   {
    "t": 181,
    "title": "What are input-target pairs in LLMs?"
   },
   {
    "t": 810,
    "title": "Coding input-output pairs in Python"
   },
   {
    "t": 1006,
    "title": "What is context size?"
   },
   {
    "t": 1370,
    "title": "Creating a DataLoader"
   },
   {
    "t": 1866,
    "title": "Implementing DataLoader in Python"
   },
   {
    "t": 2584,
    "title": "Batch size and parallel computing"
   },
   {
    "t": 2740,
    "title": "What is stride?"
   },
   {
    "t": 2982,
    "title": "Effect of larger batch size"
   },
   {
    "t": 3088,
    "title": "Lecture recap"
   }
  ]
 },
 "ghCSGRgVB_o": {
  "key": "LLM10",
  "tldr": "Token embedding = har token ID ke liye ek learned vector; embedding matrix lookup table jaisi.",
  "flow": [
   "Token ID",
   "Embedding matrix row",
   "Embedding vector"
  ],
  "points": [
   "nn.Embedding ek lookup table hai",
   "Embedding matrix training mein seekhi jaati hai",
   "Linear layer se farak: embedding index se row uthata hai"
  ],
  "links": [
   {
    "label": "🧑‍🏫 Sir ka Colab Notebook",
    "url": "https://colab.research.google.com/drive/1_ceJDQUHBasbaTB74vg2Fz2N_O2h6C3T?usp=sharing",
    "kind": "official"
   },
   {
    "label": "🧑‍🏫 Sir ka Code (Drive)",
    "url": "https://drive.google.com/file/d/1tF5aWLcZITuWy-1swK3_-63H2NCiYFWH/view?usp=sharing",
    "kind": "official"
   }
  ],
  "chapters": [
   {
    "t": 0,
    "title": "Lecture agenda"
   },
   {
    "t": 215,
    "title": "What are token embeddings?"
   },
   {
    "t": 1010,
    "title": "Hands on token embeddings demo"
   },
   {
    "t": 1577,
    "title": "LLM Embedding Weight Matrix introduction"
   },
   {
    "t": 2032,
    "title": "Coding Embedding Weight Matrix"
   },
   {
    "t": 2487,
    "title": "Embedding matrix as a lookup table"
   },
   {
    "t": 2912,
    "title": "Embedding layer vs neural network linear layer"
   },
   {
    "t": 3309,
    "title": "Lecture recap"
   }
  ]
 },
 "ufrPLpKnapU": {
  "key": "LLM11",
  "tldr": "Positional embeddings token ki position batate hain; input embedding = token + positional.",
  "flow": [
   "Token IDs",
   "Token embedding + Positional embedding",
   "Input embedding",
   "Attention"
  ],
  "points": [
   "Attention khud order nahi jaanti",
   "Absolute vs relative positional embeddings",
   "GPT absolute positional embeddings use karta hai"
  ],
  "links": [
   {
    "label": "🧑‍🏫 Sir ka Colab Notebook (Drive)",
    "url": "https://drive.google.com/file/d/1XKi9vE4_nr3B157LjgSx4iu6qUoOSgmB/view?usp=sharing",
    "kind": "official"
   }
  ],
  "chapters": [
   {
    "t": 0,
    "title": "Lecture agenda"
   },
   {
    "t": 467,
    "title": "Absolute vs Relative positional embeddings"
   },
   {
    "t": 1208,
    "title": "Hands on Python implementation"
   },
   {
    "t": 1494,
    "title": "Creating input batches using DataLoader"
   },
   {
    "t": 1824,
    "title": "Generate token embeddings"
   },
   {
    "t": 2076,
    "title": "Generate positional embeddings"
   },
   {
    "t": 2495,
    "title": "Add token and positional embeddings"
   },
   {
    "t": 2600,
    "title": "Lecture recap"
   }
  ]
 },
 "mk-6cFebjis": {
  "key": "LLM12",
  "tldr": "Poora data pipeline: tokenization → token emb → + positional emb → input embeddings.",
  "flow": [
   "Text",
   "Tokenizer (BPE)",
   "Token IDs",
   "Token emb + Pos emb",
   "Input embeddings"
  ],
  "points": [
   "Word / subword / character tokenizers",
   "Special context tokens",
   "DataLoader aur input-target pairs"
  ],
  "links": [
   {
    "label": "🧑‍🏫 Sir ka Colab Notebook (Drive)",
    "url": "https://drive.google.com/file/d/1WxQo6_pG2wwBzxXErgBBPGG2vNt7XHUV/view?usp=sharing",
    "kind": "official"
   },
   {
    "label": "💻 Dataset: the-verdict.txt",
    "url": "https://github.com/rasbt/LLMs-from-scratch/blob/main/ch02/01_main-chapter-code/the-verdict.txt",
    "kind": "ref"
   },
   {
    "label": "💻 tiktoken (GPT tokenizer)",
    "url": "https://github.com/openai/tiktoken",
    "kind": "ref"
   }
  ],
  "chapters": [
   {
    "t": 0,
    "title": "Lecture agenda"
   },
   {
    "t": 235,
    "title": "Word based tokenizer"
   },
   {
    "t": 1339,
    "title": "Special Context Tokens"
   },
   {
    "t": 1760,
    "title": "Subword and character tokenizers"
   },
   {
    "t": 2184,
    "title": "Byte Pair Encoder (BPE)"
   },
   {
    "t": 2934,
    "title": "Dataloader and input-target pairs"
   },
   {
    "t": 3833,
    "title": "Token embeddings"
   },
   {
    "t": 4966,
    "title": "Positional embeddings"
   },
   {
    "t": 5403,
    "title": "Create final input embeddings"
   }
  ]
 },
 "XN7sevVxyUM": {
  "key": "LLM13",
  "tldr": "Attention har token ko doosre tokens ki importance dekh kar context vector banane deta hai.",
  "flow": [
   "RNN limits",
   "Bahdanau attention",
   "Self-attention"
  ],
  "points": [
   "Lambi sequences mein RNN bhool jaata hai",
   "History: RNN → LSTM → Bahdanau → Transformer",
   "Self-attention: sequence khud ke andar attention"
  ],
  "links": [
   {
    "label": "📄 arXiv paper",
    "url": "https://arxiv.org/pdf/1409.0473",
    "kind": "ref"
   },
   {
    "label": "📄 arXiv paper",
    "url": "https://arxiv.org/pdf/1706.03762",
    "kind": "ref"
   },
   {
    "label": "🎨 Attention animations (jalammar)",
    "url": "https://jalammar.github.io/visualizing-neural-machine-translation-mechanics-of-seq2seq-models-with-attention/",
    "kind": "ref"
   }
  ],
  "chapters": [
   {
    "t": 0,
    "title": "Why we care about “attention”"
   },
   {
    "t": 379,
    "title": "4 types of attention mechanism"
   },
   {
    "t": 621,
    "title": "Problems with modeling long sequences"
   },
   {
    "t": 972,
    "title": "How RNNs work"
   },
   {
    "t": 1415,
    "title": "RNN Limitations"
   },
   {
    "t": 1632,
    "title": "Bahdanau Attention Mechanism"
   },
   {
    "t": 2523,
    "title": "History of RNNs, LSTMs, Attention and Transformers"
   },
   {
    "t": 2648,
    "title": "Self attention"
   },
   {
    "t": 2880,
    "title": "Lecture recap"
   }
  ]
 },
 "eSRhpYLerw4": {
  "key": "LLM14",
  "tldr": "Simplified attention (no weights): scores = dot products, softmax → weights, weighted sum → context vector.",
  "flow": [
   "Inputs",
   "Attention scores (dot)",
   "Softmax",
   "Attention weights",
   "Context vector"
  ],
  "points": [
   "Context vector = input ka context-aware version",
   "Dot product similarity batata hai",
   "Softmax se weights ka sum = 1"
  ],
  "links": [
   {
    "label": "🧑‍🏫 Sir ka Code (Drive)",
    "url": "https://drive.google.com/file/d/1b5b2PG55PjSYWkPhHy4Q3mQwjBXmCOTX/view?usp=sharing",
    "kind": "official"
   }
  ],
  "chapters": [
   {
    "t": 0,
    "title": "Lecture objective"
   },
   {
    "t": 149,
    "title": "Context vectors"
   },
   {
    "t": 574,
    "title": "Coding embedding vectors in Python"
   },
   {
    "t": 885,
    "title": "What are attention scores?"
   },
   {
    "t": 1158,
    "title": "Dot product and attention scores"
   },
   {
    "t": 1377,
    "title": "Coding attention scores in Python"
   },
   {
    "t": 1582,
    "title": "Simple normalisation"
   },
   {
    "t": 2047,
    "title": "Softmax normalisation"
   },
   {
    "t": 2254,
    "title": "Coding attention weights in Python"
   },
   {
    "t": 2626,
    "title": "Context vector calculation visualised"
   },
   {
    "t": 3019,
    "title": "Coding context vectors in Python"
   },
   {
    "t": 3329,
    "title": "Coding attention score matrix for all queries"
   },
   {
    "t": 3622,
    "title": "Coding attention weight matrix for all queries"
   },
   {
    "t": 3867,
    "title": "Coding context vector matrix for all queries"
   },
   {
    "t": 4450,
    "title": "Need for trainable weights in the attention mechanism"
   }
  ],
  "formula": "αᵢⱼ = softmax(xᵢ·xⱼ) ; zᵢ = Σⱼ αᵢⱼ xⱼ"
 },
 "UjdRN80c6p8": {
  "key": "LLM15",
  "tldr": "Self-attention with trainable Wq, Wk, Wv: Q, K, V banao, scores, scale, softmax, context.",
  "flow": [
   "X",
   "Q, K, V",
   "Q·Kᵀ / √dₖ",
   "Softmax",
   "× V",
   "Context"
  ],
  "points": [
   "Query, Key, Value weight matrices trainable",
   "Scores ko √dₖ se divide = stable gradients",
   "Sir ki sheet: scaling se variance 18.92 → 0.946"
  ],
  "links": [
   {
    "label": "🧑‍🏫 Sir ka Code (Drive)",
    "url": "https://drive.google.com/file/d/1I2RXY24kWhQ8ur3WXLjnQD2n9_C6Fj42/view?usp=sharing",
    "kind": "official"
   },
   {
    "label": "🧑‍🏫 Sir ki Attention Calculation Sheet (PNG)",
    "url": "https://drive.google.com/file/d/17-GbtuioC4fnn9AhLR2m4oSgcpTNzIbu/view?usp=sharing",
    "kind": "official"
   }
  ],
  "chapters": [
   {
    "t": 0,
    "title": "Lecture objective"
   },
   {
    "t": 244,
    "title": "Context vector recap"
   },
   {
    "t": 517,
    "title": "Key, Query and Value Weight Matrices"
   },
   {
    "t": 933,
    "title": "Coding the Key, Query and Value Weight Matrices"
   },
   {
    "t": 1351,
    "title": "Transforming Input Embeddings to Keys, Queries and Values"
   },
   {
    "t": 1507,
    "title": "Calculating attention scores"
   },
   {
    "t": 1807,
    "title": "Coding attention scores"
   },
   {
    "t": 2117,
    "title": "Calculating attention weights"
   },
   {
    "t": 2398,
    "title": "Coding attention weights"
   },
   {
    "t": 2559,
    "title": "Scaling by square root of key dimension"
   },
   {
    "t": 3066,
    "title": "Calculating context vectors"
   },
   {
    "t": 3230,
    "title": "Context vectors visually explained"
   },
   {
    "t": 3463,
    "title": "Context vector mathematical formula"
   },
   {
    "t": 3646,
    "title": "Self Attention Python class - Basic version"
   },
   {
    "t": 4148,
    "title": "Self Attention Python class - Advanced version"
   },
   {
    "t": 4349,
    "title": "One figure to visualise self attention"
   },
   {
    "t": 4529,
    "title": "Key, Query, Value intuition"
   }
  ],
  "formula": "Attention(Q,K,V) = softmax(QKᵀ/√dₖ)·V"
 },
 "h94TQOK7NRA": {
  "key": "LLM16",
  "tldr": "Causal attention future tokens ko mask karta hai taaki model aage ka jawab na dekh le.",
  "flow": [
   "Self-attention",
   "Future mask (−∞)",
   "Softmax",
   "Dropout",
   "Output"
  ],
  "points": [
   "GPT next token predict karta hai, future dekhna cheating",
   "Upper triangle ko −∞ → softmax ke baad 0",
   "Dropout overfitting kam karta hai",
   "register_buffer se mask save"
  ],
  "links": [
   {
    "label": "🧑‍🏫 Sir ka Code (Drive)",
    "url": "https://drive.google.com/file/d/1MJAE5wgH760Nzb8W_687ViYyUc7stNWN/view?usp=sharing",
    "kind": "official"
   }
  ],
  "chapters": [
   {
    "t": 0,
    "title": "Self attention recap"
   },
   {
    "t": 570,
    "title": "What is causal attention?"
   },
   {
    "t": 865,
    "title": "Coding the casual attention mask in Python"
   },
   {
    "t": 1485,
    "title": "Data leakage"
   },
   {
    "t": 1599,
    "title": "Negative infinity masking and softmax"
   },
   {
    "t": 1953,
    "title": "Dropout in causal attention"
   },
   {
    "t": 2173,
    "title": "Coding causal attention dropout in Python"
   },
   {
    "t": 2445,
    "title": "Coding the Causal Attention Class in Python"
   },
   {
    "t": 3087,
    "title": "register_buffer in PyTorch"
   },
   {
    "t": 3233,
    "title": "Next steps"
   }
  ]
 },
 "cPaBCoNdCtE": {
  "key": "LLM17",
  "tldr": "Multi-head attention: kai attention heads parallel, alag-alag patterns pakadte hain, phir concat.",
  "flow": [
   "Input",
   "Head 1, Head 2, ...",
   "Concat",
   "Output"
  ],
  "points": [
   "Har head alag relation seekhta hai",
   "Part 1: basics + Python code",
   "Efficient implementation"
  ],
  "links": [
   {
    "label": "🧑‍🏫 Sir ka Code (Drive)",
    "url": "https://drive.google.com/file/d/13oYPezurWAV4AbnFV9JWAG4uJVM65ZWB/view?usp=sharing",
    "kind": "official"
   }
  ],
  "chapters": [
   {
    "t": 0,
    "title": "Causal attention: concept recap"
   },
   {
    "t": 600,
    "title": "Causal attention class: code recap"
   },
   {
    "t": 799,
    "title": "What is multi-head attention?"
   },
   {
    "t": 1218,
    "title": "Coding multi-head attention in Python"
   },
   {
    "t": 1747,
    "title": "Making multi-head more efficient"
   }
  ]
 },
 "K5u9eEaoxFg": {
  "key": "LLM18",
  "tldr": "Weight splits wala multi-head: ek badi W se Q,K,V, phir heads mein split, har head attention, concat.",
  "flow": [
   "X",
   "Q,K,V",
   "Split into heads",
   "Attention per head",
   "Concat",
   "Output"
  ],
  "points": [
   "Output dim aur heads ki sankhya decide",
   "Dimensions ko num_heads ke hisaab se unroll",
   "Step-by-step maths"
  ],
  "links": [
   {
    "label": "🧑‍🏫 Sir ka Code (Drive)",
    "url": "https://drive.google.com/file/d/13oYPezurWAV4AbnFV9JWAG4uJVM65ZWB/view?usp=sharing",
    "kind": "official"
   }
  ],
  "chapters": [
   {
    "t": 0,
    "title": "Multi-head attention recap"
   },
   {
    "t": 198,
    "title": "Multi-head attention with weight splits introduction"
   },
   {
    "t": 581,
    "title": "Defining inputs"
   },
   {
    "t": 704,
    "title": "Decide output dimension, number of heads"
   },
   {
    "t": 825,
    "title": "Initialize trainable key, query, value weight matrices"
   },
   {
    "t": 972,
    "title": "Calculate the key, query and value matrices"
   },
   {
    "t": 1154,
    "title": "Unroll key, query, value dimensions to include num_heads"
   },
   {
    "t": 1488,
    "title": "Group matrices by number of heads"
   },
   {
    "t": 1725,
    "title": "Finding attention scores"
   },
   {
    "t": 2160,
    "title": "Finding attention weights"
   },
   {
    "t": 2645,
    "title": "Finding multi-head context vectors"
   },
   {
    "t": 3290,
    "title": "Hands on example testing"
   },
   {
    "t": 3571,
    "title": "Conclusion"
   }
  ]
 },
 "4i23dYoXp-A": {
  "key": "LLM19",
  "tldr": "LLM architecture bird's-eye: embeddings → transformer blocks → final norm → output logits.",
  "flow": [
   "Tokens",
   "Token + Pos emb",
   "Transformer blocks",
   "Output layer",
   "Logits"
  ],
  "points": [
   "GPT-2 architecture overview",
   "Dummy GPT model class",
   "Vector + positional embeddings",
   "Logits se next word prediction"
  ],
  "links": [
   {
    "label": "🧑‍🏫 Sir ka Code (Drive)",
    "url": "https://drive.google.com/file/d/1k4TwMW6HHDiS1tcbGO5ip3zD3BonwSa0/view?usp=sharing",
    "kind": "official"
   }
  ],
  "chapters": [
   {
    "t": 0,
    "title": "Goal of this lecture"
   },
   {
    "t": 217,
    "title": "Overview of the LLM architecture"
   },
   {
    "t": 694,
    "title": "GPT-2 model architecture overview"
   },
   {
    "t": 1227,
    "title": "Begin coding the GPT-2 architecture"
   },
   {
    "t": 1278,
    "title": "Dummy GPT model class"
   },
   {
    "t": 1401,
    "title": "Passing the input"
   },
   {
    "t": 1491,
    "title": "Vector embeddings"
   },
   {
    "t": 1864,
    "title": "Positional embeddings"
   },
   {
    "t": 2169,
    "title": "Transformer block"
   },
   {
    "t": 2220,
    "title": "Output logits"
   },
   {
    "t": 2580,
    "title": "LLM Architecture workflow summary"
   },
   {
    "t": 2776,
    "title": "Next steps and recap"
   }
  ]
 },
 "G3W-LT79LSI": {
  "key": "LLM20",
  "tldr": "LayerNorm har sample ke features ko mean 0, variance 1 pe laata hai — training stable.",
  "flow": [
   "x",
   "(x − mean)/√(var+ε)",
   "× scale + shift"
  ],
  "points": [
   "Internal covariate shift kam",
   "Har token ke embedding dimension pe normalize",
   "Layer vs Batch normalization"
  ],
  "links": [
   {
    "label": "🧑‍🏫 Sir ka Code (Drive)",
    "url": "https://drive.google.com/file/d/1k4TwMW6HHDiS1tcbGO5ip3zD3BonwSa0/view?usp=sharing",
    "kind": "official"
   }
  ],
  "chapters": [
   {
    "t": 0,
    "title": "Introduction"
   },
   {
    "t": 290,
    "title": "Why do we need layer normalization ?"
   },
   {
    "t": 675,
    "title": "What is layer normalization ?"
   },
   {
    "t": 999,
    "title": "Layer normalization basics in Python"
   },
   {
    "t": 1561,
    "title": "Coding the Layer normalization class in Python"
   },
   {
    "t": 1914,
    "title": "Bessel’s correction"
   },
   {
    "t": 2014,
    "title": "Testing the Layer normalization class"
   },
   {
    "t": 2215,
    "title": "Layer vs Batch normalization"
   }
  ],
  "formula": "LayerNorm(x) = γ · (x − μ)/√(σ² + ε) + β"
 },
 "d_PiwZe8UF4": {
  "key": "LLM21",
  "tldr": "GELU smooth non-linear activation; feedforward network mein use hota hai (expand → GELU → shrink).",
  "flow": [
   "x",
   "Linear (4×)",
   "GELU",
   "Linear (back)",
   "out"
  ],
  "points": [
   "GELU ReLU se smooth, negative values thoda pass",
   "Transformer block ka feedforward part",
   "GELU maths aur coding"
  ],
  "links": [
   {
    "label": "🧑‍🏫 Sir ka Code (Drive)",
    "url": "https://drive.google.com/file/d/1k4TwMW6HHDiS1tcbGO5ip3zD3BonwSa0/view?usp=sharing",
    "kind": "official"
   }
  ],
  "chapters": [
   {
    "t": 0,
    "title": "Introduction"
   },
   {
    "t": 238,
    "title": "GELU activation mathematics"
   },
   {
    "t": 529,
    "title": "Why do we use GELU?"
   },
   {
    "t": 659,
    "title": "Coding the GELU activation class"
   },
   {
    "t": 834,
    "title": "Feed forward neural network architecture"
   },
   {
    "t": 1196,
    "title": "Coding the feedforward neural network class"
   },
   {
    "t": 1466,
    "title": "Feedforward neural network advantages"
   },
   {
    "t": 1592,
    "title": "Summary"
   }
  ]
 },
 "2r0QahNdwMw": {
  "key": "LLM22",
  "tldr": "Shortcut (residual) connections input ko output mein seedha jod dete hain — vanishing gradient fix.",
  "flow": [
   "x",
   "Block",
   "+ x",
   "Output"
  ],
  "points": [
   "Deep networks mein gradients chhote hote-hote gayab",
   "Shortcut se gradient seedha pichhe flow",
   "Loss landscape smoother"
  ],
  "links": [
   {
    "label": "🧑‍🏫 Sir ka Code (Drive)",
    "url": "https://drive.google.com/file/d/1k4TwMW6HHDiS1tcbGO5ip3zD3BonwSa0/view?usp=sharing",
    "kind": "official"
   }
  ],
  "chapters": [
   {
    "t": 0,
    "title": "Recap"
   },
   {
    "t": 150,
    "title": "Introduction to shortcut connections"
   },
   {
    "t": 193,
    "title": "The vanishing gradient problem"
   },
   {
    "t": 397,
    "title": "Shortcut connections mechanism"
   },
   {
    "t": 599,
    "title": "Mathematical understanding"
   },
   {
    "t": 890,
    "title": "Shortcut connections visual effect on loss landscape"
   },
   {
    "t": 1002,
    "title": "Coding shortcut connections in Python"
   },
   {
    "t": 1375,
    "title": "Gradient flow without shortcut connections"
   },
   {
    "t": 1687,
    "title": "Gradient flow with shortcut connections"
   },
   {
    "t": 1848,
    "title": "Summary"
   }
  ],
  "formula": "out = F(x) + x"
 },
 "dvH6lFGhFrs": {
  "key": "LLM23",
  "tldr": "Transformer block ke 5 parts: LayerNorm, Multi-head attention, Dropout, Feedforward (GELU), shortcuts.",
  "flow": [
   "x",
   "LN",
   "MHA",
   "Dropout",
   "+x",
   "LN",
   "FFN",
   "Dropout",
   "+x"
  ],
  "points": [
   "Input aur output shape same rehti hai",
   "Pre-norm: LayerNorm sublayer se pehle",
   "TransformerBlock class code"
  ],
  "links": [
   {
    "label": "🧑‍🏫 Sir ka Code (Drive)",
    "url": "https://drive.google.com/file/d/1k4TwMW6HHDiS1tcbGO5ip3zD3BonwSa0/view?usp=sharing",
    "kind": "official"
   }
  ],
  "chapters": [
   {
    "t": 0,
    "title": "Transformer block visualised"
   },
   {
    "t": 236,
    "title": "5 components of the transformer block"
   },
   {
    "t": 988,
    "title": "Transformer block shape preservation"
   },
   {
    "t": 1174,
    "title": "Let us jump into code!"
   },
   {
    "t": 1274,
    "title": "Coding LayerNorm and FeedForward Neural Network class"
   },
   {
    "t": 1540,
    "title": "Coding the transformer block class in Python"
   },
   {
    "t": 2037,
    "title": "Transformer block code summary"
   },
   {
    "t": 2112,
    "title": "Testing the transformer class using simple example"
   },
   {
    "t": 2469,
    "title": "Lecture summary and next steps"
   }
  ]
 },
 "G3-JgHckzjw": {
  "key": "LLM24",
  "tldr": "124M GPT-2: embeddings → dropout → 12 transformer blocks → final LayerNorm → output head.",
  "flow": [
   "Tokens",
   "Tok+Pos emb",
   "Dropout",
   "12× Transformer block",
   "Final LN",
   "Linear",
   "Logits"
  ],
  "points": [
   "GPT-2 small config",
   "Parameters aur memory calculation",
   "GPTModel class test"
  ],
  "links": [
   {
    "label": "🧑‍🏫 Sir ka Code (Drive)",
    "url": "https://drive.google.com/file/d/1k4TwMW6HHDiS1tcbGO5ip3zD3BonwSa0/view?usp=sharing",
    "kind": "official"
   }
  ],
  "chapters": [
   {
    "t": 0,
    "title": "Birds eye view of GPT-2 architecture"
   },
   {
    "t": 465,
    "title": "Token, positional and input embeddings"
   },
   {
    "t": 1049,
    "title": "Dropout layer"
   },
   {
    "t": 1247,
    "title": "The 8 steps of the transformer block"
   },
   {
    "t": 1957,
    "title": "Post transformer layer normalisation"
   },
   {
    "t": 2016,
    "title": "Output layer"
   },
   {
    "t": 2420,
    "title": "Coding the entire GPT-2 architecture in Python"
   },
   {
    "t": 3102,
    "title": "Testing the GPT model class on a simple example"
   },
   {
    "t": 3231,
    "title": "Parameter and memory calculations"
   },
   {
    "t": 3476,
    "title": "Conclusion and summary"
   }
  ]
 },
 "F1Sm7z2R96w": {
  "key": "LLM25",
  "tldr": "Logits → softmax probs → sabse bada prob wala token = next token; repeat karke text banta hai.",
  "flow": [
   "Input text",
   "GPT",
   "Logits",
   "Softmax",
   "argmax",
   "Next token",
   "append",
   "repeat"
  ],
  "points": [
   "Greedy decoding",
   "Softmax probabilities banata hai",
   "Predictions ka analysis"
  ],
  "links": [
   {
    "label": "🧑‍🏫 Sir ka Code (Drive)",
    "url": "https://drive.google.com/file/d/1k4TwMW6HHDiS1tcbGO5ip3zD3BonwSa0/view?usp=sharing",
    "kind": "official"
   }
  ],
  "chapters": [
   {
    "t": 0,
    "title": "How LLM generates text?"
   },
   {
    "t": 191,
    "title": "GPT Model recap"
   },
   {
    "t": 312,
    "title": "GPT Model visual flow"
   },
   {
    "t": 481,
    "title": "Converting output logins into next word prediction"
   },
   {
    "t": 860,
    "title": "Next word prediction visualised"
   },
   {
    "t": 1190,
    "title": "Coding the next token generator function"
   },
   {
    "t": 1788,
    "title": "Role of softmax in next token prediction"
   },
   {
    "t": 1937,
    "title": "Testing the next token generator function"
   },
   {
    "t": 2128,
    "title": "Analysing the next token predictions"
   },
   {
    "t": 2243,
    "title": "Recap and summary"
   }
  ]
 },
 "7TKCrt--bWI": {
  "key": "LLM26",
  "tldr": "LLM loss = next-token prediction ka cross-entropy; perplexity = exp(loss).",
  "flow": [
   "Inputs & targets",
   "Logits",
   "Flatten",
   "Cross-entropy",
   "Loss"
  ],
  "points": [
   "Targets input se ek aage",
   "Cross entropy sahi token ki prob pe",
   "Perplexity loss ko samajhne layak banata hai"
  ],
  "links": [
   {
    "label": "🧑‍🏫 Sir ka Code (Drive)",
    "url": "https://drive.google.com/file/d/1mH02fCTT0575ecaNnaDGAm2TTXvpXU3t/view?usp=sharing",
    "kind": "official"
   }
  ],
  "chapters": [
   {
    "t": 0,
    "title": "Objectives of lecture"
   },
   {
    "t": 492,
    "title": "Inputs and targets"
   },
   {
    "t": 728,
    "title": "LLM Model Outputs"
   },
   {
    "t": 1275,
    "title": "Coding the LLM Model Outputs"
   },
   {
    "t": 1818,
    "title": "Cross entropy loss in LLMs"
   },
   {
    "t": 2690,
    "title": "Coding the LLM cross entropy loss"
   },
   {
    "t": 3068,
    "title": "Perplexity loss measure"
   },
   {
    "t": 3222,
    "title": "Recap and next steps"
   }
  ],
  "formula": "Perplexity = e^loss"
 },
 "zuj_NJNouAA": {
  "key": "LLM27",
  "tldr": "Real book dataset (the-verdict.txt) pe input-target batches banao aur train/val loss nikaalo.",
  "flow": [
   "Dataset",
   "Tokenize",
   "Dataloader",
   "Batches",
   "Model",
   "Loss"
  ],
  "points": [
   "Input-target pairs banana",
   "Multiple batches ka average loss",
   "Train aur validation loaders"
  ],
  "links": [
   {
    "label": "🧑‍🏫 Sir ka Code (Drive)",
    "url": "https://drive.google.com/file/d/1U03f--JS0He7zbUqcG5qHTBcZMa5YlM3/view?usp=sharing",
    "kind": "official"
   },
   {
    "label": "💻 Dataset: the-verdict.txt",
    "url": "https://github.com/rasbt/LLMs-from-scratch/blob/main/ch02/01_main-chapter-code/the-verdict.txt",
    "kind": "ref"
   },
   {
    "label": "💻 tiktoken (GPT tokenizer)",
    "url": "https://github.com/openai/tiktoken",
    "kind": "ref"
   }
  ],
  "chapters": [
   {
    "t": 0,
    "title": "Lecture Objectives"
   },
   {
    "t": 212,
    "title": "Understanding the dataset"
   },
   {
    "t": 439,
    "title": "How to construct LLM input-target pairs?"
   },
   {
    "t": 854,
    "title": "How to get the LLM loss?"
   },
   {
    "t": 979,
    "title": "How to get the LLM output?"
   },
   {
    "t": 1336,
    "title": "Finding the loss between the target and LLM output"
   },
   {
    "t": 1563,
    "title": "Finding loss for multiple batches"
   },
   {
    "t": 1989,
    "title": "Coding: Loading the dataset"
   },
   {
    "t": 2135,
    "title": "Coding: Implementing the dataloader class"
   },
   {
    "t": 2399,
    "title": "Coding: Creating training and validation dataloaders"
   },
   {
    "t": 2734,
    "title": "Coding: implementing the LLM architecture"
   },
   {
    "t": 2877,
    "title": "Coding: LLM Loss function implementation"
   },
   {
    "t": 3223,
    "title": "Coding: Finding LLM Loss on our dataset"
   },
   {
    "t": 3355,
    "title": "Next steps"
   }
  ]
 },
 "Zxf-34voZss": {
  "key": "LLM28",
  "tldr": "Pretraining loop: har batch pe forward → loss → backward → optimizer step; train/val loss plot.",
  "flow": [
   "Batch",
   "Forward",
   "Loss",
   "Backward",
   "Optimizer",
   "repeat",
   "Plot"
  ],
  "points": [
   "~160M parameters",
   "Overfitting: train loss girta, val loss badhta",
   "LLM pretraining results analysis"
  ],
  "links": [
   {
    "label": "🧑‍🏫 Sir ka Code (Drive)",
    "url": "https://drive.google.com/file/d/1p87nemE6wFjGhkX4kC7KfGv1juMZJrMr/view?usp=sharing",
    "kind": "official"
   },
   {
    "label": "💻 Dataset: the-verdict.txt",
    "url": "https://github.com/rasbt/LLMs-from-scratch/blob/main/ch02/01_main-chapter-code/the-verdict.txt",
    "kind": "ref"
   }
  ],
  "chapters": [
   {
    "t": 0,
    "title": "LLM loss function recap"
   },
   {
    "t": 623,
    "title": "LLM Pretraining loop"
   },
   {
    "t": 1025,
    "title": "Measuring LLM parameters (~160 M)"
   },
   {
    "t": 1298,
    "title": "Coding the LLM Pretraining loop"
   },
   {
    "t": 1810,
    "title": "Pretraining the LLM on our dataset"
   },
   {
    "t": 2055,
    "title": "Analyzing pretraining results"
   },
   {
    "t": 2360,
    "title": "LLM Overfitting"
   },
   {
    "t": 2456,
    "title": "Next steps"
   }
  ]
 },
 "oG1FPVnY0pI": {
  "key": "LLM29",
  "tldr": "Temperature scaling logits ko T se divide karta hai: high T = creative, low T = predictable.",
  "flow": [
   "Logits",
   "Logits / T",
   "Softmax",
   "Sample (multinomial)"
  ],
  "points": [
   "Greedy ki jagah probabilistic sampling",
   "High T → flat distribution, low T → sharp",
   "Physics ke \"temperature\" se naam"
  ],
  "links": [
   {
    "label": "🧑‍🏫 Sir ka Code (Drive)",
    "url": "https://drive.google.com/file/d/1H6E79zXNsdG_Hn8y2wh6p6mj8o5GGJmD/view?usp=sharing",
    "kind": "official"
   }
  ],
  "chapters": [
   {
    "t": 0,
    "title": "Traditional next token generation"
   },
   {
    "t": 211,
    "title": "Probabilistic next token generation"
   },
   {
    "t": 245,
    "title": "Multinomial probability distribution"
   },
   {
    "t": 396,
    "title": "Predicting next token from multinomial"
   },
   {
    "t": 880,
    "title": "What is temperature scaling?"
   },
   {
    "t": 940,
    "title": "Coding the temperature scaling"
   },
   {
    "t": 1277,
    "title": "Interpreting temperature scaling"
   },
   {
    "t": 1373,
    "title": "Temperature scaling visualised"
   },
   {
    "t": 1461,
    "title": "Recap and next steps"
   }
  ],
  "formula": "p = softmax(logits / T)"
 },
 "EhU32O7DkA4": {
  "key": "LLM30",
  "tldr": "Top-k sampling sirf top k probable tokens rakhta hai, baaki −∞ — bakwaas tokens nahi aate.",
  "flow": [
   "Logits",
   "Top-k rakho",
   "baaki −∞",
   "Temperature",
   "Softmax",
   "Sample"
  ],
  "points": [
   "Temperature ke saath combine",
   "Demo example pe test",
   "Decoding strategies overfitting ka effect kam dikhati hain"
  ],
  "links": [
   {
    "label": "🧑‍🏫 Sir ka Code (Drive)",
    "url": "https://drive.google.com/file/d/1H6E79zXNsdG_Hn8y2wh6p6mj8o5GGJmD/view?usp=sharing",
    "kind": "official"
   }
  ],
  "chapters": [
   {
    "t": 0,
    "title": "Temperature Scaling recap"
   },
   {
    "t": 339,
    "title": "What is top-k sampling?"
   },
   {
    "t": 447,
    "title": "Coding top-k sampling in Python"
   },
   {
    "t": 657,
    "title": "Merging temperature scaling with top-k sampling"
   },
   {
    "t": 811,
    "title": "Coding top-k sampling + temperature scaling in Python"
   },
   {
    "t": 1057,
    "title": "Testing top-k + temperature scaling on demo example"
   },
   {
    "t": 1145,
    "title": "Role of decoding strategies in reducing overfitting"
   }
  ]
 },
 "Bc-9sf0VihQ": {
  "key": "LLM31",
  "tldr": "torch.save se model + optimizer state save, load_state_dict se wapas load.",
  "flow": [
   "Trained model",
   "torch.save",
   "File",
   "load_state_dict",
   "Resume"
  ],
  "points": [
   "Training dobara shuru karne ki zaroorat nahi",
   "Optimizer history bhi save"
  ],
  "links": [
   {
    "label": "🧑‍🏫 Sir ka Code (Drive)",
    "url": "https://drive.google.com/file/d/1k--iNpy0ynmiHCyn4YC8yiZFbzDNT-nO/view?usp=sharing",
    "kind": "official"
   }
  ],
  "chapters": [
   {
    "t": 0,
    "title": "Recap"
   },
   {
    "t": 168,
    "title": "Saving and loading model parameters"
   },
   {
    "t": 420,
    "title": "Saving and loading the optimizer parameters and history"
   }
  ]
 },
 "yXrGeDNuymY": {
  "key": "LLM32",
  "tldr": "OpenAI ke pretrained GPT-2 weights download karke apne GPT model mein load karo.",
  "flow": [
   "GPT-2 weights (TF)",
   "Download",
   "Param dict",
   "Apne model mein assign",
   "Test"
  ],
  "points": [
   "Khud pretrain karna mehenga",
   "Pretrained weights se model turant achha text",
   "Weights ka parameter dictionary samjho"
  ],
  "links": [
   {
    "label": "🧑‍🏫 Sir ka Code (Drive)",
    "url": "https://drive.google.com/file/d/1k--iNpy0ynmiHCyn4YC8yiZFbzDNT-nO/view?usp=sharing",
    "kind": "official"
   },
   {
    "label": "🧑‍🏫 Sir ka gpt_download3.py (Drive)",
    "url": "https://drive.google.com/file/d/1JX_DNJ9Xvty_ItciHhl_3TyOfahkGvvI/view?usp=sharing",
    "kind": "official"
   }
  ],
  "chapters": [
   {
    "t": 0,
    "title": "Need for retrained weights"
   },
   {
    "t": 146,
    "title": "Open AI GPT-2 weights"
   },
   {
    "t": 218,
    "title": "Loading libraries"
   },
   {
    "t": 312,
    "title": "Gpt2 weights downloading introduction"
   },
   {
    "t": 477,
    "title": "Understanding the gpt downloaded files"
   },
   {
    "t": 725,
    "title": "Understanding the gpt-2 download code"
   },
   {
    "t": 863,
    "title": "Understanding the gpt-2 parameter dictionary"
   },
   {
    "t": 1720,
    "title": "Downloading gpt-2 weights into Python code"
   },
   {
    "t": 2074,
    "title": "Integrating the gpt-2 weights with our LLM architecture"
   },
   {
    "t": 2601,
    "title": "Testing the pre-trained GPT2 model"
   },
   {
    "t": 2725,
    "title": "Research explorations and next steps"
   }
  ]
 },
 "yZpy_hsC1bE": {
  "key": "LLM33",
  "tldr": "Finetuning 2 tarah: classification (spam/ham) aur instruction. Email dataset download, balance, split.",
  "flow": [
   "Pretrained LLM",
   "Classification FT / Instruction FT",
   "Spam dataset",
   "Balance & split"
  ],
  "points": [
   "Spam dataset imbalanced → balance",
   "Train/val/test splits"
  ],
  "links": [
   {
    "label": "🧑‍🏫 Sir ka Code (Drive)",
    "url": "https://drive.google.com/file/d/1XcmKqTul6id86nUUvFsCgy-uBWttvWXf/view?usp=sharing",
    "kind": "official"
   }
  ],
  "chapters": [
   {
    "t": 0,
    "title": "Recap"
   },
   {
    "t": 99,
    "title": "What is finetuning?"
   },
   {
    "t": 286,
    "title": "Finetuning practical example"
   },
   {
    "t": 461,
    "title": "Instruction and classification finetuning"
   },
   {
    "t": 860,
    "title": "Hands on project: email classification finetuning"
   },
   {
    "t": 955,
    "title": "Coding: downloading the email classification dataset"
   },
   {
    "t": 1149,
    "title": "Coding: Balancing the dataset"
   },
   {
    "t": 1296,
    "title": "Training, validation and testing dataset splits"
   },
   {
    "t": 1554,
    "title": "Summary and next steps"
   }
  ]
 },
 "f6zqClXOh7Y": {
  "key": "LLM34",
  "tldr": "Spam dataset class: texts tokenize, sabko same length (end-of-text padding), phir DataLoaders.",
  "flow": [
   "Emails",
   "Tokenize",
   "Pad to max length",
   "Dataset",
   "DataLoaders"
  ],
  "points": [
   "Sab samples equal length chahiye batch ke liye",
   "Padding token = end-of-text",
   "Train/val/test loaders"
  ],
  "links": [
   {
    "label": "💻 tiktoken (GPT tokenizer)",
    "url": "https://github.com/openai/tiktoken",
    "kind": "ref"
   }
  ],
  "chapters": [
   {
    "t": 0,
    "title": "Recap of classification finetuning"
   },
   {
    "t": 213,
    "title": "Datasets and Dataloaders introduction"
   },
   {
    "t": 354,
    "title": "Equal text length for all data samples"
   },
   {
    "t": 506,
    "title": "End of text padding"
   },
   {
    "t": 782,
    "title": "Coding the Spam Dataset class in Python"
   },
   {
    "t": 1370,
    "title": "Coding the Data Loaders"
   },
   {
    "t": 1784,
    "title": "Recap and next steps"
   }
  ]
 },
 "izyxvl-2JlM": {
  "key": "LLM35",
  "tldr": "GPT ke output head ko classification head (2 classes) se replace; sirf last layers + head train.",
  "flow": [
   "Pretrained GPT-2",
   "Replace output head (2 classes)",
   "Freeze lower layers",
   "Last token output"
  ],
  "points": [
   "Last token ka output classification ke liye",
   "Kaunsi layers fine-tune karni hain chuno"
  ],
  "links": [
   {
    "label": "🧑‍🏫 Sir ka Code (Drive)",
    "url": "https://drive.google.com/file/d/1oXbv0T9t74pEXejQ3o7w9ZABGLjHmFsu/view?usp=sharing",
    "kind": "official"
   }
  ],
  "chapters": [
   {
    "t": 0,
    "title": "Recap of classification fine-tuning so far"
   },
   {
    "t": 366,
    "title": "Loading OpenAI GPT-2 pretrained weights"
   },
   {
    "t": 973,
    "title": "Adding classification head to model architecture"
   },
   {
    "t": 1207,
    "title": "Select layers which want to fine-tune"
   },
   {
    "t": 1501,
    "title": "Coding the finetuning architecture"
   },
   {
    "t": 1904,
    "title": "Extracting last token output"
   },
   {
    "t": 1992,
    "title": "Next steps"
   }
  ]
 },
 "0PpxZ3kNPWo": {
  "key": "LLM36",
  "tldr": "Spam classifier fine-tune: logits → labels, accuracy, cross-entropy loss, training loop, naye data pe test.",
  "flow": [
   "Batches",
   "Model",
   "Last-token logits",
   "Loss/Accuracy",
   "Train",
   "Test new emails"
  ],
  "points": [
   "Predicted label = argmax",
   "Fine-tuning training loop",
   "Results analysis"
  ],
  "links": [
   {
    "label": "🧑‍🏫 Sir ka Code (Drive)",
    "url": "https://drive.google.com/file/d/1oXbv0T9t74pEXejQ3o7w9ZABGLjHmFsu/view?usp=sharing",
    "kind": "official"
   }
  ],
  "chapters": [
   {
    "t": 0,
    "title": "Recap of classification fine-tuning so far"
   },
   {
    "t": 351,
    "title": "Converting LLM outputs to predicted labels"
   },
   {
    "t": 574,
    "title": "Measuring classification accuracy"
   },
   {
    "t": 923,
    "title": "Cross entropy loss function implementation"
   },
   {
    "t": 1444,
    "title": "Fine-tuning training loop implementation"
   },
   {
    "t": 2015,
    "title": "Analysing training results"
   },
   {
    "t": 2316,
    "title": "Testing model on new data"
   },
   {
    "t": 2722,
    "title": "Next steps for exploration and research"
   }
  ]
 },
 "1bLhvqZzdaQ": {
  "key": "LLM37",
  "tldr": "Instruction finetuning: instruction-response pairs ko Alpaca prompt format mein badlo, split karo.",
  "flow": [
   "Dataset",
   "Alpaca format",
   "Train/Val/Test split"
  ],
  "points": [
   "Alpaca format: Instruction, Input, Response",
   "Model instructions follow karna seekhta hai",
   "Stanford Alpaca dataset format"
  ],
  "links": [
   {
    "label": "🧑‍🏫 Sir ka Code (Drive)",
    "url": "https://drive.google.com/file/d/13jgqjSY-GOKhLoOsedUuZPXHTzQXrnt1/view?usp=sharing",
    "kind": "official"
   },
   {
    "label": "💻 Dataset: instruction-data.json",
    "url": "https://github.com/rasbt/LLMs-from-scratch/blob/main/ch07/01_main-chapter-code/instruction-data.json",
    "kind": "ref"
   },
   {
    "label": "💻 Stanford Alpaca",
    "url": "https://github.com/tatsu-lab/stanford_alpaca",
    "kind": "ref"
   }
  ],
  "chapters": [
   {
    "t": 0,
    "title": "What is instruction fine-tuning?"
   },
   {
    "t": 208,
    "title": "Instruction fine-tuning examples"
   },
   {
    "t": 515,
    "title": "Steps for instruction fine-tuning"
   },
   {
    "t": 546,
    "title": "Preparing and loading the dataset"
   },
   {
    "t": 791,
    "title": "Converting instructions into Alpaca prompt format"
   },
   {
    "t": 1324,
    "title": "Splitting dataset into train-test-validation"
   }
  ]
 },
 "bkUkcyL_Xxc": {
  "key": "LLM38",
  "tldr": "Batching ke 5 steps: format → tokenize → pad → target IDs → padding ko −100.",
  "flow": [
   "Prompt format",
   "Tokenize",
   "Pad",
   "Targets (shift)",
   "Pad targets = −100"
  ],
  "points": [
   "−100 ignore index: padding loss mein count nahi",
   "Custom collate function",
   "InstructionDataset class"
  ],
  "links": [
   {
    "label": "🧑‍🏫 Sir ka Code (Drive)",
    "url": "https://drive.google.com/file/d/13jgqjSY-GOKhLoOsedUuZPXHTzQXrnt1/view?usp=sharing",
    "kind": "official"
   },
   {
    "label": "💻 Dataset: instruction-data.json",
    "url": "https://github.com/rasbt/LLMs-from-scratch/blob/main/ch07/01_main-chapter-code/instruction-data.json",
    "kind": "ref"
   },
   {
    "label": "💻 Stanford Alpaca",
    "url": "https://github.com/tatsu-lab/stanford_alpaca",
    "kind": "ref"
   },
   {
    "label": "💻 tiktoken (GPT tokenizer)",
    "url": "https://github.com/openai/tiktoken",
    "kind": "ref"
   },
   {
    "label": "📄 arXiv paper",
    "url": "https://arxiv.org/abs/2405.14394",
    "kind": "ref"
   }
  ],
  "chapters": [
   {
    "t": 0,
    "title": "Instruction finetuning recap so far"
   },
   {
    "t": 353,
    "title": "Batching the dataset introduction"
   },
   {
    "t": 548,
    "title": "Tokenizing formatted data"
   },
   {
    "t": 685,
    "title": "Padding token IDs"
   },
   {
    "t": 906,
    "title": "Creating target IDs for training"
   },
   {
    "t": 1404,
    "title": "Replace padding tokens with “ignore index = -100”"
   },
   {
    "t": 1471,
    "title": "Coding the Instruction Dataset class"
   },
   {
    "t": 1670,
    "title": "Coding the custom collate padding function"
   },
   {
    "t": 1924,
    "title": "Coding target token IDs"
   },
   {
    "t": 2202,
    "title": "Coding the padding token replacement with “ignore index = -100”"
   },
   {
    "t": 2467,
    "title": "Significance of PyTorch “ignore index = -100”"
   },
   {
    "t": 2822,
    "title": "Masking target token IDs"
   },
   {
    "t": 3040,
    "title": "Recap and summary"
   }
  ]
 },
 "egFqsJQ9kuY": {
  "key": "LLM39",
  "tldr": "Instruction dataset ke liye train/val/test DataLoaders banao aur output visualize karo.",
  "flow": [
   "InstructionDataset",
   "Collate",
   "DataLoader",
   "Batches"
  ],
  "points": [
   "Custom collate padding ke saath",
   "Training loader output dekhna"
  ],
  "links": [
   {
    "label": "🧑‍🏫 Sir ka Code (Drive)",
    "url": "https://drive.google.com/file/d/1Gp_f7SmzDBMuzIxSpnR948F1KHKApHM1/view?usp=sharing",
    "kind": "official"
   },
   {
    "label": "💻 Dataset: instruction-data.json",
    "url": "https://github.com/rasbt/LLMs-from-scratch/blob/main/ch07/01_main-chapter-code/instruction-data.json",
    "kind": "ref"
   },
   {
    "label": "💻 Stanford Alpaca",
    "url": "https://github.com/tatsu-lab/stanford_alpaca",
    "kind": "ref"
   }
  ],
  "chapters": [
   {
    "t": 0,
    "title": "Instruction finetuning recap"
   },
   {
    "t": 710,
    "title": "Coding the data loaders in Python"
   },
   {
    "t": 1130,
    "title": "Visualizing training data loader output"
   },
   {
    "t": 1365,
    "title": "Recap and next steps"
   }
  ]
 },
 "__OiQznq4ao": {
  "key": "LLM40",
  "tldr": "Pretrained GPT-2 weights load karke dekho model finetuning se pehle instructions pe kaisa reply deta hai.",
  "flow": [
   "Pretrained GPT-2",
   "Load weights",
   "Instruction prompt",
   "Weak response"
  ],
  "points": [
   "Base model instructions follow nahi karta",
   "Finetuning se pehle baseline"
  ],
  "links": [
   {
    "label": "🧑‍🏫 Sir ka Code (Drive)",
    "url": "https://drive.google.com/file/d/1qyydJT5PC0eK4B0pXlbJ3N1f3gPKA6i6/view?usp=sharing",
    "kind": "official"
   },
   {
    "label": "💻 Dataset: instruction-data.json",
    "url": "https://github.com/rasbt/LLMs-from-scratch/blob/main/ch07/01_main-chapter-code/instruction-data.json",
    "kind": "ref"
   },
   {
    "label": "💻 Stanford Alpaca",
    "url": "https://github.com/tatsu-lab/stanford_alpaca",
    "kind": "ref"
   }
  ],
  "chapters": [
   {
    "t": 0,
    "title": "Instruction finetuning recap"
   },
   {
    "t": 94,
    "title": "Why do we need a pre-trained LLM?"
   },
   {
    "t": 335,
    "title": "Coding - load a pre-trained LLM"
   },
   {
    "t": 789,
    "title": "Pre-trained LLM performance"
   },
   {
    "t": 1105,
    "title": "Recap and next steps"
   }
  ]
 },
 "r7unILsP0Es": {
  "key": "LLM41",
  "tldr": "Instruction finetuning training loop: prompt+response pe next-token loss, phir fine-tuned replies dekho.",
  "flow": [
   "Batches",
   "Forward",
   "Loss (targets)",
   "Backward",
   "Update",
   "Monitor replies"
  ],
  "points": [
   "Loss wahi next-token cross-entropy",
   "Fine-tuned LLM results monitor"
  ],
  "links": [
   {
    "label": "🧑‍🏫 Sir ka Code (Drive)",
    "url": "https://drive.google.com/file/d/1OCpr4GZVmNNEXDpLuG2GZ1LlnJ_uvqPN/view?usp=sharing",
    "kind": "official"
   },
   {
    "label": "💻 Dataset: instruction-data.json",
    "url": "https://github.com/rasbt/LLMs-from-scratch/blob/main/ch07/01_main-chapter-code/instruction-data.json",
    "kind": "ref"
   },
   {
    "label": "💻 Stanford Alpaca",
    "url": "https://github.com/tatsu-lab/stanford_alpaca",
    "kind": "ref"
   }
  ],
  "chapters": [
   {
    "t": 0,
    "title": "Instruction finetuning process"
   },
   {
    "t": 313,
    "title": "Understanding the finetuning training loop"
   },
   {
    "t": 382,
    "title": "Understanding the finetuning loss function"
   },
   {
    "t": 560,
    "title": "Coding the finetuning training loop in Python"
   },
   {
    "t": 1042,
    "title": "Monitoring the finetuned LLM results"
   },
   {
    "t": 1377,
    "title": "Recap and next steps"
   }
  ]
 },
 "7m2jV7BOFkA": {
  "key": "LLM42",
  "tldr": "Fine-tuned LLM evaluate: responses save karo, MMLU / human preference / LLM-as-judge (Ollama + Llama 3).",
  "flow": [
   "Responses",
   "JSON save",
   "MMLU / Human compare / LLM judge (Ollama)"
  ],
  "points": [
   "MMLU = multiple choice benchmark",
   "Human preference comparison",
   "Ek LLM doosre LLM ko score karta hai"
  ],
  "links": [
   {
    "label": "🧑‍🏫 Sir ka Code (Drive)",
    "url": "https://drive.google.com/file/d/1FQIzAGdBVgSqR_39Qx4jQYoAOYARkkld/view?usp=sharing",
    "kind": "official"
   },
   {
    "label": "💻 Dataset: instruction-data.json",
    "url": "https://github.com/rasbt/LLMs-from-scratch/blob/main/ch07/01_main-chapter-code/instruction-data.json",
    "kind": "ref"
   },
   {
    "label": "💻 Stanford Alpaca",
    "url": "https://github.com/tatsu-lab/stanford_alpaca",
    "kind": "ref"
   },
   {
    "label": "📄 arXiv paper",
    "url": "https://arxiv.org/pdf/2009.03300",
    "kind": "ref"
   },
   {
    "label": "📊 AlpacaEval",
    "url": "https://tatsu-lab.github.io/alpaca_eval/",
    "kind": "ref"
   }
  ],
  "chapters": [
   {
    "t": 0,
    "title": "Instruction fine-tuning recap"
   },
   {
    "t": 277,
    "title": "The need for LLM evaluation"
   },
   {
    "t": 400,
    "title": "Extracting and saving LLM responses"
   },
   {
    "t": 718,
    "title": "3 methods to evaluate instruction fine-tuned LLM performance"
   },
   {
    "t": 787,
    "title": "Evaluation Method 1 - MMLU"
   },
   {
    "t": 943,
    "title": "Evaluation Method 2 - Human preference comparison"
   },
   {
    "t": 964,
    "title": "Evaluation Method 3 - LLM measures another LLM"
   },
   {
    "t": 1100,
    "title": "Collecting LLM responses in JSON format"
   },
   {
    "t": 1295,
    "title": "Saving the LLM parameters"
   },
   {
    "t": 1448,
    "title": "Evaluating the fine-tuning LLM introduction"
   },
   {
    "t": 1473,
    "title": "Ollama introduction and setup"
   },
   {
    "t": 1918,
    "title": "Query Llama 3 and generate response"
   },
   {
    "t": 2155,
    "title": "Using Llama 3 to evaluate our fine-tuned LLM"
   },
   {
    "t": 2724,
    "title": "Steps to improve the fine-tuned model"
   },
   {
    "t": 2991,
    "title": "Recap and summary"
   }
  ]
 },
 "_xH-jXNFRjA": {
  "key": "LLM43",
  "tldr": "Poori LLM series ka 20-min recap: data → attention → architecture → pretraining → finetuning.",
  "flow": [
   "Tokenize & embeddings",
   "Attention",
   "GPT architecture",
   "Pretraining",
   "Fine-tuning"
  ],
  "points": [
   "Interview revision ke liye",
   "Bird's-eye view"
  ],
  "links": [
   {
    "label": "🧑‍🏫 Sir ka Code (Drive)",
    "url": "https://drive.google.com/file/d/1FQIzAGdBVgSqR_39Qx4jQYoAOYARkkld/view?usp=sharing",
    "kind": "official"
   }
  ],
  "chapters": []
 }
};
window.SIR_LINKS = {
 "miro": [],
 "note": "In 78 video descriptions mein koi miro.com ya Telegram link publicly listed nahi mila.",
 "strip": [
  {
   "label": "📁 NN Lecture 1: Whiteboard Notes + Code (Drive)",
   "url": "https://drive.google.com/drive/folders/1mGd0b_YPzWvIeToXAXoZAobNRzqM60Pd?usp=sharing"
  },
  {
   "label": "▶️ NN Playlist (Vizuara)",
   "url": "https://www.youtube.com/playlist?list=PLPTV0NXA_ZSj6tNyn_UadmUeU3Q3oR-hu"
  },
  {
   "label": "▶️ LLM Playlist (Vizuara)",
   "url": "https://www.youtube.com/playlist?list=PLPTV0NXA_ZSgsLAr8YCgCwhPIJNNtexWu"
  },
  {
   "label": "💻 rasbt/LLMs-from-scratch (series ki reference book code)",
   "url": "https://github.com/rasbt/LLMs-from-scratch"
  }
 ]
};
