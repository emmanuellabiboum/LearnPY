const LEVELS = [
  {
    id: 1,
    name: "Premier contact",
    desc: "Introduction à Python et print()",
    icon: "bi-1-circle",
    intro: {
      source: "CS50",
    videoUrl: "https://www.youtube.com/embed/nLRL_NcnK-4",
    title: "Introduction à Python"
  },
    reward: { id:'star1', icon:'bi-star', name:'Première étoile', cost:0 },
    questions: [
      {
        code: "print('Bonjour Python')",
        question: "Que va afficher ce code ?",
        answers: ["Bonjour Python", "'Bonjour Python'", "print", "Erreur"],
        correct: 0,
        explanation: "Exactement ! print() affiche exactement le texte entre les guillemets. Sans les guillemets, juste le texte.",
        wrongExplanation: "Pas tout à fait. Les guillemets ' ' ne s'affichent pas, seul le texte dedans s'affiche."
      },
      {
        code: "print(42)",
        question: "Quel est le résultat ?",
        answers: ["42", "Erreur", "print(42)", "None"],
        correct: 0,
        explanation: "Correct ! On peut afficher des nombres aussi. print() affiche tout ce qu'on met entre les parenthèses.",
        wrongExplanation: "Non, print(42) affiche juste 42. La parenthèse et le mot print ne s'affichent pas."
      },
      {
        code: "print('5' + '3')",
        question: "Que s'affiche ?",
        answers: ["8", "53", "'53'", "Erreur"],
        correct: 1,
        explanation: "Super ! Quand on met + entre deux textes (entre guillemets), ça les colle ensemble. C'est pas une addition, c'est une fusion !",
        wrongExplanation: "Attention : '5' + '3' ne font pas 8, car ce sont des textes, pas des nombres. Ça colle le texte : 53"
      },
      {
        code: "print(2 * 3)",
        question: "Résultat ?",
        answers: ["23", "6", "2*3", "Erreur"],
        correct: 1,
        explanation: "Bien ! Ici 2 * 3 sont des nombres (pas de guillemets), donc 2 * 3 = 6. Les maths ça marche !",
        wrongExplanation: "Attention : ce sont des nombres, pas du texte. Donc Python calcule : 2 * 3 = 6"
      },
      {
        code: "print(10 - 4 + 2)",
        question: "Résultat ?",
        answers: ["4", "8", "12", "Erreur"],
        correct: 1,
        explanation: "Parfait ! Python calcule de gauche à droite : d'abord 10 - 4 = 6, puis 6 + 2 = 8.",
        wrongExplanation: "Rappel : les opérations se font de gauche à droite. 10 - 4 = 6, puis 6 + 2 = 8"
      }
    ]
  },

  {
    id: 2,
    name: "Variables",
    desc: "Affectation et création de variables",
    icon: "bi-2-circle",
    intro: {
      source: "OpenClassrooms",
    videoUrl: "https://www.youtube.com/embed/kqtD5dpn9C8",
    title: "Variables Python"
  },
    reward: { id:'var1', icon:'bi-box', name:'Boîte 1', cost:0 },
    questions: [
      {
        code: "x = 10\nprint(x)",
        question: "Que s'affiche ?",
        answers: ["x", "10", "Erreur", "None"],
        correct: 1,
        explanation: "Exact ! On met 10 dans la boîte 'x', puis on affiche ce qu'il y a dedans : 10",
        wrongExplanation: "Non, quand on utilise une variable sans guillemets, on affiche ce qu'il y a dedans, pas le nom de la variable."
      },
      {
        code: "age = 25\nage = age + 1\nprint(age)",
        question: "Résultat ?",
        answers: ["25", "26", "age", "Erreur"],
        correct: 1,
        explanation: "Bien ! age commence à 25, puis on ajoute 1, donc age = 26. On imprime 26.",
        wrongExplanation: "Attention : age = age + 1 signifie qu'on ajoute 1 à age. C'est 25 + 1 = 26"
      },
      {
        code: "a = 5\nb = a\nprint(b)",
        question: "Que s'affiche ?",
        answers: ["5", "a", "Erreur", "None"],
        correct: 0,
        explanation: "Parfait ! On copie la valeur de 'a' dans 'b'. Comme a = 5, alors b = 5 aussi.",
        wrongExplanation: "Non, b = a signifie qu'on copie la valeur de a (qui est 5) dans b. Donc b = 5"
      },
      {
        code: "x = 3\ny = x\nx = 7\nprint(y)",
        question: "Résultat ?",
        answers: ["7", "3", "x", "Erreur"],
        correct: 1,
        explanation: "Super ! D'abord y reçoit 3 (la valeur de x). Puis x change à 7. Mais y garde 3 !", 
        wrongExplanation: "Attention : quand on change x après, y ne change pas. y a reçu 3 et garde cette valeur."
      },
      {
        code: "num = 15\nprint(num * 2)",
        question: "S'affiche ?",
        answers: ["15", "30", "num*2", "Erreur"],
        correct: 1,
        explanation: "Correct ! num = 15, donc num * 2 = 30. Python affiche 30.",
        wrongExplanation: "Non, num * 2 est une opération. Comme num = 15, ça fait 15 * 2 = 30"
      }
    ]
  },

  {
    id: 3,
    name: "Types de données",
    desc: "int, float, str, bool et type()",
    icon: "bi-3-circle",
    intro: {
       source: "OpenClassrooms",
    videoUrl: "https://www.youtube.com/embed/kqtD5dpn9C8",
    title: "Types de données"
  },
    reward: { id:'type1', icon:'bi-layers', name:'Couche type', cost:0 },
    questions: [
      {
        code: "x = 42\ntype(x)",
        question: "Quel est le type ?",
        answers: ["float", "int", "str", "bool"],
        correct: 1,
        explanation: "Exact ! 42 est un nombre entier (sans virgule). C'est un int.",
        wrongExplanation: "Non, 42 est un nombre entier. Les int c'est pour les nombres sans virgule."
      },
      {
        code: "y = 3.14\ntype(y)",
        question: "Quel est le type ?",
        answers: ["int", "float", "str", "double"],
        correct: 1,
        explanation: "Bien ! 3.14 a une virgule. C'est un float (nombre décimal).",
        wrongExplanation: "Non, 3.14 a une virgule. C'est un float, pas un int."
      },
      {
        code: "nom = 'Alice'\ntype(nom)",
        question: "Quel type ?",
        answers: ["string", "str", "char", "text"],
        correct: 1,
        explanation: "Parfait ! 'Alice' c'est du texte entre guillemets. C'est un str.",
        wrongExplanation: "Attention : Python appelle ça 'str' (pour string), pas string."
      },
      {
        code: "resultat = 5 > 3\ntype(resultat)",
        question: "Type de resultat ?",
        answers: ["int", "float", "bool", "str"],
        correct: 2,
        explanation: "Super ! 5 > 3 c'est une comparaison qui retourne True ou False. C'est un bool.",
        wrongExplanation: "Non, les comparaisons (5 > 3) retournent True ou False. C'est un type bool."
      },
      {
        code: "print(int(3.7))",
        question: "Que s'affiche ?",
        answers: ["3.7", "3", "4", "Erreur"],
        correct: 1,
        explanation: "Exact ! int() transforme un float en int. 3.7 devient 3 (on enlève la virgule).",
        wrongExplanation: "Attention : int(3.7) enlève la partie décimale. Ça donne 3, pas 4."
      }
    ]
  },

  {
    id: 4,
    name: "Opérateurs",
    desc: "+, -, *, /, //, %, **",
    icon: "bi-calculator",
    intro: {
      source: "OpenClassrooms",
    videoUrl: "https://www.youtube.com/embed/kqtD5dpn9C8",
    title: "Opérateurs"
  },

    reward: { id:'op1', icon:'bi-plus-square', name:'Calculatrice', cost:0 },
    questions: [
      {
        code: "print(7 // 2)",
        question: "Division entière ?",
        answers: ["3.5", "3", "4", "Erreur"],
        correct: 1,
        explanation: "Exact ! // divise et garde que la partie entière. 7 divisé par 2 = 3 (on ignore le reste).",
        wrongExplanation: "Non, // donne le résultat entier de la division. Ici 7 ÷ 2 = 3, pas 3.5."
      },
      {
        code: "print(10 % 3)",
        question: "Modulo ?",
        answers: ["3", "1", "3.33", "Erreur"],
        correct: 1,
        explanation: "Bien ! % donne le reste de la division. 10 divisé par 3 = 3 reste 1.",
        wrongExplanation: "% n'est pas la division normale. C'est le reste : 10 divisé par 3 laisse 1 de reste."
      },
      {
        code: "print(2 ** 3)",
        question: "Puissance ?",
        answers: ["6", "8", "5", "Erreur"],
        correct: 1,
        explanation: "Correct ! ** c'est la puissance. 2 à la puissance 3 = 2 × 2 × 2 = 8.",
        wrongExplanation: "** c'est la puissance, pas la multiplication. 2 ** 3 = 2 × 2 × 2 = 8."
      },
      {
        code: "a = 5\na = a + 2\nprint(a)",
        question: "Résultat ?",
        answers: ["52", "7", "5", "Erreur"],
        correct: 1,
        explanation: "Super ! a commence à 5, puis on ajoute 2. a devient 7.",
        wrongExplanation: "Non, c'est une addition normale. 5 + 2 = 7, pas 52 (qui serait du texte)."
      },
      {
        code: "print(3 * 2 + 1)",
        question: "Ordre opérateurs ?",
        answers: ["7", "9", "10", "Erreur"],
        correct: 0,
        explanation: "Bien ! La multiplication se fait avant l'addition. D'abord 3 * 2 = 6, puis 6 + 1 = 7.",
        wrongExplanation: "Attention à l'ordre : * se fait avant +. Donc 3 * 2 d'abord (= 6), puis + 1."
      }
    ]
  },

  {
    id: 5,
    name: "Affichage formaté",
    desc: "print() avec f-strings",
    icon: "bi-5-circle",
    intro: {
      source: "freeCodeCamp",
    videoUrl: "https://www.youtube.com/embed/kqtD5dpn9C8",
    title: "f-strings"
  },
    reward: { id:'print1', icon:'bi-printer', name:'Imprimante', cost:0 },
    questions: [
      {
        code: "nom = 'Bob'\nprint(f'Bonjour {nom}')",
        question: "S'affiche ?",
        answers: ["Bonjour {nom}", "Bonjour Bob", "nom", "Erreur"],
        correct: 1,
        explanation: "Parfait ! Avec f devant et {}, Python remplace {nom} par la valeur de nom (Bob).",
        wrongExplanation: "L'affichage littéral {nom} ne fonctionne que sans le f. Avec f, Python remplace la variable."
      },
      {
        code: "x = 10\nprint(f'x = {x}')",
        question: "S'affiche ?",
        answers: ["x = {x}", "x = 10", "{x}", "Erreur"],
        correct: 1,
        explanation: "Correct ! Le f permet de mettre une variable dans le texte. {x} devient 10.",
        wrongExplanation: "Sans le f au début, {x} ne se remplace pas. Il faut la f pour que ça marche !"
      },
      {
        code: "a = 5\nb = 3\nprint(f'{a} + {b} = {a+b}')",
        question: "S'affiche ?",
        answers: ["5 + 3 = 8", "a + b = 8", "{a} + {b}", "Erreur"],
        correct: 0,
        explanation: "Super ! On peut même faire des calculs entre les {}. {a+b} calcule 5 + 3 = 8.",
        wrongExplanation: "Les f-strings peuvent faire des calculs ! {a+b} se remplace par le résultat."
      },
      {
        code: "print('x' * 5)",
        question: "Résultat ?",
        answers: ["x*5", "xxxxx", "5", "Erreur"],
        correct: 1,
        explanation: "Bien ! * avec du texte répète ce texte. 'x' * 5 affiche x cinq fois.",
        wrongExplanation: "* n'est pas une multiplication ici. Ça répète le texte. 'x' * 5 = xxxxx."
      },
      {
        code: "print('a', 'b', 'c')",
        question: "S'affiche ?",
        answers: ["abc", "a b c", "'a' 'b' 'c'", "Erreur"],
        correct: 1,
        explanation: "Exact ! Quand on met plusieurs éléments dans print() séparés par des virgules, ils s'affichent avec des espaces entre eux.",
        wrongExplanation: "print() avec des virgules met des espaces entre chaque élément. Les guillemets ne s'affichent pas."
      }
    ]
  },

  {
    id: 6,
    name: "Comparaisons",
    desc: "==, !=, <, >, <=, >=, and, or, not",
    icon: "bi-6-circle",
    intro: {
      source: "freeCodeCamp",
    videoUrl: "https://www.youtube.com/embed/kqtD5dpn9C8",
    title: "Comparaisons"
  },
    reward: { id:'cmp1', icon:'bi-check2', name:'Validation', cost:0 },
    questions: [
      {
        code: "5 > 3",
        question: "Résultat ?",
        answers: ["True", "False", "Erreur", "8"],
        correct: 0,
        explanation: "Exact ! 5 est supérieur à 3. C'est True (vrai).",
        wrongExplanation: "C'est une question vraie. 5 > 3 est vrai, donc c'est True."
      },
      {
        code: "5 == '5'",
        question: "Résultat ?",
        answers: ["True", "False", "Erreur", "10"],
        correct: 1,
        explanation: "Bien ! 5 (nombre) n'est pas égal à '5' (texte). Ils sont différents types. C'est False.",
        wrongExplanation: "5 et '5' ne sont pas pareils ! L'un est un nombre, l'autre est du texte."
      },
      {
        code: "not True",
        question: "Résultat ?",
        answers: ["True", "False", "not", "Erreur"],
        correct: 1,
        explanation: "Correct ! 'not' veut dire le contraire. not True = False.",
        wrongExplanation: "'not' inverse le résultat. not True devient False."
      },
      {
        code: "3 < 5 and 5 < 10",
        question: "Résultat ?",
        answers: ["True", "False", "Erreur", "15"],
        correct: 0,
        explanation: "Super ! 'and' veut dire que les deux doivent être vraies. 3 < 5 ✓ ET 5 < 10 ✓. Donc True.",
        wrongExplanation: "'and' signifie que les DEUX conditions doivent être vraies. Ici c'est le cas !"
      },
      {
        code: "x = 0\nif x:\n    print('A')\nelse:\n    print('B')",
        question: "S'affiche ?",
        answers: ["A", "B", "AB", "Erreur"],
        correct: 1,
        explanation: "Parfait ! 0 c'est faux en Python. Donc else s'exécute et affiche 'B'.",
        wrongExplanation: "En Python, 0 c'est considéré comme faux. Donc la condition 'if x:' est fausse."
      }
    ]
  },

  {
    id: 7,
    name: "Conditions",
    desc: "if, elif, else",
    icon: "bi-diagram-3",
    intro: {
      source: "freeCodeCamp",
    videoUrl: "https://www.youtube.com/embed/kqtD5dpn9C8",
    title: "Conditions if / elif / else"
  },
    reward: { id:'if1', icon:'bi-signpost', name:'Panneau direction', cost:0 },
    questions: [
      {
        code: "age = 20\nif age >= 18:\n    print('Adulte')\nelse:\n    print('Mineur')",
        question: "S'affiche ?",
        answers: ["Adulte", "Mineur", "age", "Erreur"],
        correct: 0,
        explanation: "Exact ! 20 >= 18 est vrai. Le code après 'if' s'exécute. S'affiche 'Adulte'.",
        wrongExplanation: "20 est plus grand que 18, donc la condition est vraie. C'est 'Adulte'."
      },
      {
        code: "note = 12\nif note >= 15:\n    print('A')\nelif note >= 10:\n    print('B')\nelse:\n    print('C')",
        question: "Résultat ?",
        answers: ["A", "B", "C", "Erreur"],
        correct: 1,
        explanation: "Bien ! 12 < 15 (faux), mais 12 >= 10 (vrai). Donc le elif s'exécute : 'B'.",
        wrongExplanation: "Le premier if est faux, mais le elif est vrai. 12 >= 10 ? Oui ! Donc 'B'."
      },
      {
        code: "x = 5\nif x > 10:\n    print('Grand')\nelif x > 0:\n    print('Petit positif')\nelse:\n    print('Négatif')",
        question: "S'affiche ?",
        answers: ["Grand", "Petit positif", "Négatif", "Erreur"],
        correct: 1,
        explanation: "Super ! 5 > 10 (faux), mais 5 > 0 (vrai). Le elif s'exécute : 'Petit positif'.",
        wrongExplanation: "if faux, mais elif vrai. 5 est positif, donc 'Petit positif'."
      },
      {
        code: "temperature = 25\nif temperature > 30:\n    print('Chaud')\nelse:\n    print('Normal')",
        question: "S'affiche ?",
        answers: ["Chaud", "Normal", "25", "Erreur"],
        correct: 1,
        explanation: "Correct ! 25 n'est pas supérieur à 30. La condition est fausse, donc 'else' s'exécute : 'Normal'.",
        wrongExplanation: "25 > 30 est faux. On va au else : 'Normal'."
      },
      {
        code: "score = 50\nif score >= 100:\n    print('Gagné')\nelif score >= 50:\n    print('Moyen')\nelse:\n    print('Perdu')",
        question: "Résultat ?",
        answers: ["Gagné", "Moyen", "Perdu", "Erreur"],
        correct: 1,
        explanation: "Parfait ! 50 < 100 (faux), mais 50 >= 50 (vrai). Le elif s'exécute : 'Moyen'.",
        wrongExplanation: "if faux, mais elif vrai. 50 >= 50, donc 'Moyen'."
      }
    ]
  },

  {
    id: 8,
    name: "Boucles for",
    desc: "Itérer avec range() et listes",
    icon: "bi-8-circle",
    intro: {
      source: "freeCodeCamp",
    videoUrl: "https://www.youtube.com/embed/kqtD5dpn9C8",
    title: "Boucles for"
  },
    reward: { id:'for1', icon:'bi-arrow-repeat', name:'Boucle', cost:0 },
    questions: [
      {
        code: "for i in range(3):\n    print(i)",
        question: "S'affiche ?",
        answers: ["0 1 2", "1 2 3", "0 1", "Erreur"],
        correct: 0,
        explanation: "Exact ! range(3) donne 0, 1, 2 (pas 3). La boucle affiche chaque nombre.",
        wrongExplanation: "range(3) commence à 0 et va jusqu'à 2 (pas 3). Donc 0 1 2."
      },
      {
        code: "total = 0\nfor i in range(1, 4):\n    total = total + i\nprint(total)",
        question: "Résultat ?",
        answers: ["3", "6", "1", "Erreur"],
        correct: 1,
        explanation: "Bien ! La boucle additionne 1 + 2 + 3 = 6.",
        wrongExplanation: "range(1, 4) donne 1, 2, 3. On les additionne tous : 1 + 2 + 3 = 6."
      },
      {
        code: "for x in [10, 20, 30]:\n    print(x * 2)",
        question: "S'affiche ?",
        answers: ["20 40 60", "10 20 30", "x*2", "Erreur"],
        correct: 0,
        explanation: "Super ! x prend chaque valeur : 10 (→20), 20 (→40), 30 (→60).",
        wrongExplanation: "x * 2 se calcule pour chaque élément. 10*2, 20*2, 30*2."
      },
      {
        code: "count = 0\nfor i in range(5):\n    count = count + 1\nprint(count)",
        question: "Résultat ?",
        answers: ["5", "4", "0", "Erreur"],
        correct: 0,
        explanation: "Correct ! La boucle tourne 5 fois. count augmente de 1 chaque fois : 1, 2, 3, 4, 5.",
        wrongExplanation: "range(5) = 0,1,2,3,4 (5 fois). count augmente à chaque itération = 5."
      },
      {
        code: "for i in range(0, 10, 2):\n    print(i)",
        question: "S'affiche ?",
        answers: ["0 1 2 3 4 5 6 7 8 9", "0 2 4 6 8", "1 3 5 7 9", "Erreur"],
        correct: 1,
        explanation: "Parfait ! range(0, 10, 2) va de 0 à 10 en sautant de 2 : 0, 2, 4, 6, 8.",
        wrongExplanation: "Le 3ème chiffre (2) c'est le saut. De 0 à 10, en sautant de 2."
      }
    ]
  },

  {
    id: 9,
    name: "Boucles while",
    desc: "Boucler tant que condition est vraie",
    icon: "bi-9-circle",
    intro: {
      source: "freeCodeCamp",
    videoUrl: "https://www.youtube.com/embed/kqtD5dpn9C8",
    title: "Boucles while"
  },
    reward: { id:'while1', icon:'bi-hourglass', name:'Sablier', cost:0 },
    questions: [
      {
        code: "x = 0\nwhile x < 3:\n    print(x)\n    x = x + 1",
        question: "S'affiche ?",
        answers: ["0 1 2", "0 1 2 3", "1 2 3", "Erreur"],
        correct: 0,
        explanation: "Exact ! Tant que x < 3 : affiche x, puis augmente. 0→1→2, puis 3 n'est pas < 3, stop.",
        wrongExplanation: "La boucle s'arrête quand x < 3 devient faux. 3 n'est pas < 3."
      },
      {
        code: "x = 5\nwhile x > 3:\n    print(x)\n    x = x - 1",
        question: "Résultat ?",
        answers: ["5 4", "5 4 3", "4 3", "Erreur"],
        correct: 0,
        explanation: "Bien ! x = 5 (>3 ✓), affiche 5, devient 4. x = 4 (>3 ✓), affiche 4, devient 3. x = 3 (>3 ✗), s'arrête.",
        wrongExplanation: "Tant que x > 3 : affiche x. Quand x = 3, ce n'est plus > 3."
      },
      {
        code: "count = 0\nwhile count < 3:\n    count = count + 1\nprint(count)",
        question: "S'affiche ?",
        answers: ["3", "2", "1", "Erreur"],
        correct: 0,
        explanation: "Super ! count va de 0 à 1 à 2 à 3. Quand count = 3, ce n'est plus < 3, s'arrête. Affiche 3.",
        wrongExplanation: "count augmente chaque fois. 0→1→2→3. Quand 3 ce n'est pas < 3, la boucle stop."
      },
      {
        code: "i = 1\ntotal = 0\nwhile i <= 3:\n    total = total + i\n    i = i + 1\nprint(total)",
        question: "Résultat ?",
        answers: ["6", "3", "5", "Erreur"],
        correct: 0,
        explanation: "Correct ! Additionne 1 + 2 + 3 = 6.",
        wrongExplanation: "i va de 1 à 3 (<=3). total = 0+1+2+3 = 6."
      },
      {
        code: "x = 10\nwhile x > 5:\n    print('x')\n    x = x - 2",
        question: "Combien de 'x' s'affichent ?",
        answers: ["1", "2", "3", "Erreur"],
        correct: 1,
        explanation: "Parfait ! x = 10 (>5 ✓, affiche), 8 (>5 ✓, affiche), 6 (>5 ✓, affiche), 4 (>5 ✗, s'arrête).",
        wrongExplanation: "x = 10→8→6. Trois fois c'est > 5. À 4 c'est fini."
      }
    ]
  },

  {
    id: 10,
    name: "Listes - Bases",
    desc: "Créer et accéder aux éléments",
    icon: "bi-list-ul",
    intro: {
      source: "freeCodeCamp",
    videoUrl: "https://www.youtube.com/embed/kqtD5dpn9C8",
    title: "Listes"
  },
    reward: { id:'list1', icon:'bi-collection', name:'Collection', cost:0 },
    questions: [
      {
        code: "fruits = ['pomme', 'banane', 'orange']\nprint(fruits[0])",
        question: "S'affiche ?",
        answers: ["'pomme'", "pomme", "banane", "Erreur"],
        correct: 1,
        explanation: "Exact ! [0] c'est le premier élément (en informatique, on compte à partir de 0). Le premier fruit est pomme.",
        wrongExplanation: "Les listes commencent à 0 en Python. [0] = premier élément. Les guillemets ne s'affichent pas."
      },
      {
        code: "nombres = [1, 2, 3, 4]\nprint(nombres[2])",
        question: "Résultat ?",
        answers: ["1", "2", "3", "Erreur"],
        correct: 2,
        explanation: "Bien ! [2] c'est le 3ème élément. Compte : [0]=1, [1]=2, [2]=3.",
        wrongExplanation: "[2] c'est la 3ème place. 0→1→2. Le 3ème nombre est 3."
      },
      {
        code: "lst = [10, 20, 30]\nlst[1] = 25\nprint(lst)",
        question: "S'affiche ?",
        answers: ["[10, 20, 30]", "[10, 25, 30]", "[25]", "Erreur"],
        correct: 1,
        explanation: "Super ! [1] = 20, on le change en 25. La liste devient [10, 25, 30].",
        wrongExplanation: "lst[1] = 25 remplace l'élément à la position 1. On le change, pas ajoute."
      },
      {
        code: "items = ['a', 'b', 'c']\nprint(len(items))",
        question: "Résultat ?",
        answers: ["3", "a", "c", "Erreur"],
        correct: 0,
        explanation: "Correct ! len() compte le nombre d'éléments. Il y a 3 éléments : 'a', 'b', 'c'.",
        wrongExplanation: "len() = longueur. Combien d'éléments ? 3."
      },
      {
        code: "data = [1, 2, 3]\ndata.append(4)\nprint(data)",
        question: "S'affiche ?",
        answers: ["[1, 2, 3]", "[1, 2, 3, 4]", "[4]", "Erreur"],
        correct: 1,
        explanation: "Parfait ! append() ajoute un élément à la fin. 4 est ajouté à la liste.",
        wrongExplanation: "append() ajoute un élément à la fin de la liste. 4 s'ajoute à [1, 2, 3]."
      }
    ]
  },

  {
    id: 11,
    name: "Listes - Opérations",
    desc: "Slicing, min, max, sum",
    icon: "bi-scissors",
    intro: {
      source: "freeCodeCamp",
    videoUrl: "https://www.youtube.com/embed/kqtD5dpn9C8",
    title: "Opérations sur les listes"
  },
    reward: { id:'slice1', icon:'bi-diagram-2', name:'Tranche', cost:0 },
    questions: [
      {
        code: "lst = [1, 2, 3, 4, 5]\nprint(lst[1:3])",
        question: "Résultat ?",
        answers: ["[1, 2]", "[2, 3]", "[2, 3, 4]", "Erreur"],
        correct: 1,
        explanation: "Exact ! [1:3] prend du index 1 jusqu'à 3 (pas inclus). Donc éléments 1 et 2, qui sont 2 et 3.",
        wrongExplanation: "[1:3] commence à 1 et va jusqu'à (mais pas inclus) 3. Donc [1] et [2]."
      },
      {
        code: "lst = [10, 20, 30, 40]\nprint(lst[-1])",
        question: "Dernier élément ?",
        answers: ["10", "20", "40", "Erreur"],
        correct: 2,
        explanation: "Bien ! Les nombres négatifs comptent de la fin. [-1] = dernier, [-2] = avant-dernier, etc. Ici 40.",
        wrongExplanation: "-1 signifie 'le dernier' en Python. Le dernier élément est 40."
      },
      {
        code: "nombres = [3, 1, 4, 1, 5]\nprint(min(nombres))",
        question: "Minimum ?",
        answers: ["3", "1", "5", "Erreur"],
        correct: 1,
        explanation: "Super ! min() trouve le plus petit nombre. Entre 3, 1, 4, 1, 5 le plus petit est 1.",
        wrongExplanation: "min() c'est le minimum, le plus petit nombre. C'est 1."
      },
      {
        code: "data = [2, 5, 8]\nprint(max(data))",
        question: "Maximum ?",
        answers: ["2", "5", "8", "Erreur"],
        correct: 2,
        explanation: "Correct ! max() trouve le plus grand nombre. Entre 2, 5, 8 le plus grand est 8.",
        wrongExplanation: "max() c'est le maximum, le plus grand nombre. C'est 8."
      },
      {
        code: "vals = [10, 20, 30]\nprint(sum(vals))",
        question: "Somme ?",
        answers: ["30", "60", "20", "Erreur"],
        correct: 1,
        explanation: "Parfait ! sum() additionne tous les éléments. 10 + 20 + 30 = 60.",
        wrongExplanation: "sum() additionne tous les nombres. 10 + 20 + 30 = 60."
      }
    ]
  },

  {
    id: 12,
    name: "Dictionnaires",
    desc: "Clés et valeurs",
    icon: "bi-key",
    intro: {
      source: "freeCodeCamp",
    videoUrl: "https://www.youtube.com/embed/kqtD5dpn9C8",
    title: "Dictionnaires"
  },
    reward: { id:'dict1', icon:'bi-bookmark', name:'Dictionnaire', cost:0 },
    questions: [
      {
        code: "personne = {'nom': 'Alice', 'age': 30}\nprint(personne['nom'])",
        question: "S'affiche ?",
        answers: ["Alice", "'Alice'", "nom", "Erreur"],
        correct: 0,
        explanation: "Exact ! personne['nom'] accède à la valeur associée à la clé 'nom', qui est 'Alice'. Les guillemets ne s'affichent pas.",
        wrongExplanation: "d['clé'] accède à la valeur. La clé 'nom' → 'Alice' (sans guillemets)."
      },
      {
        code: "d = {'a': 1, 'b': 2}\nprint(d['b'])",
        question: "Résultat ?",
        answers: ["1", "2", "'b'", "Erreur"],
        correct: 1,
        explanation: "Bien ! d['b'] accède à la valeur pour la clé 'b', qui est 2.",
        wrongExplanation: "La clé 'b' a la valeur 2. d['b'] = 2."
      },
      {
        code: "info = {'pays': 'France'}\ninfo['ville'] = 'Paris'\nprint(info)",
        question: "Contient ?",
        answers: ["{'pays': 'France'}", "{'ville': 'Paris'}", "{'pays': 'France', 'ville': 'Paris'}", "Erreur"],
        correct: 2,
        explanation: "Super ! On ajoute une nouvelle clé-valeur. Le dictionnaire contient maintenant les deux.",
        wrongExplanation: "On ajoute une paire clé-valeur. Le dictionnaire se met à jour."
      },
      {
        code: "d = {'x': 10, 'y': 20}\nprint(len(d))",
        question: "Nombre de clés ?",
        answers: ["1", "2", "30", "Erreur"],
        correct: 1,
        explanation: "Correct ! len() compte le nombre de paires clé-valeur. Il y a 2 clés : 'x' et 'y'.",
        wrongExplanation: "len(d) compte le nombre de clés. 'x' et 'y' = 2 clés."
      },
      {
        code: "scores = {'Alice': 95, 'Bob': 87}\nprint(scores['Alice'])",
        question: "Score d'Alice ?",
        answers: ["87", "95", "Alice", "Erreur"],
        correct: 1,
        explanation: "Parfait ! La clé 'Alice' a la valeur 95. C'est le score d'Alice.",
        wrongExplanation: "scores['Alice'] accède au score d'Alice, qui est 95."
      }
    ]
  },

  {
    id: 13,
    name: "Fonctions",
    desc: "Définir et appeler des fonctions",
    icon: "bi-lightning",
    intro: {
      source: "CS50",
    videoUrl: "https://www.youtube.com/embed/nLRL_NcnK-4",
    title: "Fonctions Python"
  },
    reward: { id:'func1', icon:'bi-gear', name:'Fonction', cost:0 },
    questions: [
      {
        code: "def saluer():\n    print('Bonjour')\nsaluer()",
        question: "S'affiche ?",
        answers: ["saluer", "Bonjour", "def", "Erreur"],
        correct: 1,
        explanation: "Exact ! 'def' crée la fonction, les () l'appellent. saluer() exécute la fonction et affiche 'Bonjour'.",
        wrongExplanation: "def définit la fonction, saluer() l'appelle. L'appel () exécute le code dedans."
      },
      {
        code: "def add(a, b):\n    return a + b\nprint(add(3, 5))",
        question: "Résultat ?",
        answers: ["3", "5", "8", "Erreur"],
        correct: 2,
        explanation: "Bien ! add(3, 5) : a=3, b=5, additionne et retourne 8. Puis print affiche 8.",
        wrongExplanation: "La fonction ajoute 3 + 5 = 8 et le retourne. print affiche 8."
      },
      {
        code: "def double(x):\n    return x * 2\nprint(double(7))",
        question: "S'affiche ?",
        answers: ["7", "14", "2", "Erreur"],
        correct: 1,
        explanation: "Super ! double(7) : x=7, retourne 7 * 2 = 14.",
        wrongExplanation: "La fonction prend 7, le multiplie par 2 = 14."
      },
      {
        code: "def carre(n):\n    return n * n\nprint(carre(4))",
        question: "Résultat ?",
        answers: ["4", "8", "16", "Erreur"],
        correct: 2,
        explanation: "Correct ! carre(4) : n=4, retourne 4 * 4 = 16.",
        wrongExplanation: "carre calcule n * n. 4 * 4 = 16."
      },
      {
        code: "def greet(name):\n    return f'Bonjour {name}'\nprint(greet('Bob'))",
        question: "S'affiche ?",
        answers: ["Bonjour Bob", "Bob", "name", "Erreur"],
        correct: 0,
        explanation: "Parfait ! greet('Bob') met 'Bob' dans name, retourne f'Bonjour Bob' = 'Bonjour Bob'.",
        wrongExplanation: "La fonction prend le paramètre et l'ajoute au texte. Retourne 'Bonjour Bob'."
      }
    ]
  },

  {
    id: 14,
    name: "Chaînes",
    desc: "Méthodes et opérations sur strings",
    icon: "bi-chat-left-text",
    intro: {
      source: "freeCodeCamp",
    videoUrl: "https://www.youtube.com/embed/kqtD5dpn9C8",
    title: "Chaînes de caractères"
  },
    reward: { id:'str1', icon:'bi-type', name:'Texte', cost:0 },
    questions: [
      {
        code: "s = 'hello'\nprint(s.upper())",
        question: "Résultat ?",
        answers: ["hello", "HELLO", "Hello", "Erreur"],
        correct: 1,
        explanation: "Exact ! .upper() met tous les caractères en majuscules. 'hello' devient 'HELLO'.",
        wrongExplanation: ".upper() transforme le texte en MAJUSCULES. 'hello' → 'HELLO'."
      },
      {
        code: "s = 'WORLD'\nprint(s.lower())",
        question: "S'affiche ?",
        answers: ["WORLD", "world", "World", "Erreur"],
        correct: 1,
        explanation: "Bien ! .lower() met tous les caractères en minuscules. 'WORLD' devient 'world'.",
        wrongExplanation: ".lower() transforme le texte en minuscules. 'WORLD' → 'world'."
      },
      {
        code: "s = 'Python'\nprint(len(s))",
        question: "Longueur ?",
        answers: ["5", "6", "P", "Erreur"],
        correct: 1,
        explanation: "Super ! len() compte les caractères. 'Python' a 6 lettres : P, y, t, h, o, n.",
        wrongExplanation: "len() compte le nombre de caractères. 'Python' = 6 lettres."
      },
      {
        code: "s = 'bonjour'\nprint(s[0])",
        question: "Premier caractère ?",
        answers: ["b", "o", "bonjour", "Erreur"],
        correct: 0,
        explanation: "Correct ! [0] c'est le premier caractère. 'bonjour'[0] = 'b'.",
        wrongExplanation: "Les strings se comptent aussi comme les listes. [0] = premier caractère = 'b'."
      },
      {
        code: "words = 'hello world'\nprint(words.split())",
        question: "Résultat ?",
        answers: ["'hello world'", "['hello', 'world']", "['hello world']", "Erreur"],
        correct: 1,
        explanation: "Parfait ! .split() coupe la chaîne par les espaces et retourne une liste. 'hello world' → ['hello', 'world'].",
        wrongExplanation: ".split() découpe le texte. Par défaut, il coupe par les espaces."
      }
    ]
  },

  {
    id: 15,
    name: "Fichiers",
    desc: "Lire et écrire dans des fichiers",
    icon: "bi-file-text",
    intro: {
      source: "CS50",
    videoUrl: "https://www.youtube.com/embed/nLRL_NcnK-4",
    title: "Manipulation des fichiers"
  },
    reward: { id:'file1', icon:'bi-folder', name:'Dossier', cost:0 },
    questions: [
      {
        code: "with open('data.txt', 'r') as f:\n    contenu = f.read()",
        question: "Mode correct pour lire ?",
        answers: ["'w'", "'r'", "'a'", "Erreur"],
        correct: 1,
        explanation: "Exact ! 'r' = read (lire). C'est le mode pour ouvrir un fichier en lecture.",
        wrongExplanation: "'r' = read. C'est pour lire le contenu d'un fichier. 'w' c'est pour écrire."
      },
      {
        code: "with open('output.txt', 'w') as f:\n    f.write('Hello')",
        question: "Mode correct pour écrire ?",
        answers: ["'r'", "'w'", "'a'", "Erreur"],
        correct: 1,
        explanation: "Bien ! 'w' = write (écrire). C'est le mode pour créer ou modifier un fichier.",
        wrongExplanation: "'w' = write. C'est pour écrire dans un fichier. 'r' c'est pour lire."
      },
      {
        code: "lignes = f.readlines()",
        question: "readlines() retourne ?",
        answers: ["string", "list", "int", "Erreur"],
        correct: 1,
        explanation: "Super ! .readlines() retourne une liste de lignes. Chaque ligne est un élément de la liste.",
        wrongExplanation: "readlines() retourne une liste. Chaque ligne du fichier = un élément."
      },
      {
        code: "f.write('texte\\n')",
        question: "Écrire une ligne avec retour à la ligne ?",
        answers: ["correct", "oubli \\n", "oubli .write()", "Erreur"],
        correct: 0,
        explanation: "Correct ! \\n à la fin crée un retour à la ligne. Sinon tout s'écrit sur la même ligne.",
        wrongExplanation: "Pour que la prochaine ligne soit sur une nouvelle ligne, il faut ajouter \\n."
      },
      {
        code: "with open('file.txt', 'w') as f:\n    f.write('line1\\n')\n    f.write('line2')",
        question: "Nombre de lignes écrites ?",
        answers: ["1", "2", "3", "Erreur"],
        correct: 1,
        explanation: "Parfait ! 'line1' puis retour à la ligne (\\n) puis 'line2'. Ça fait 2 lignes.",
        wrongExplanation: "line1 est sur la ligne 1, puis \\n fait un retour, line2 est sur la ligne 2."
      }
    ]
  }
];
