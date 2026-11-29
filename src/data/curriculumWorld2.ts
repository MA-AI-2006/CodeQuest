import type { BattleChallenge } from '../types/game';

export const WORLD2_CHALLENGES: BattleChallenge[] = [
  // =========================================================
  // LEVEL 9 — OOP: CLASSES & OBJECTS
  // =========================================================
  {
    id: 'w2_classes',
    worldId: 2,
    regionOrder: 9,
    conceptId: 'oop_classes',
    requiredConcepts: ['functions', 'oop_classes'],
    regionName: 'Courtyard of Blueprints',
    mapCoords: { x: 48, y: 50 },
    encounterType: 'trainer',
    enemyName: 'Sir Cedric',
    enemyCreatureId: 'bramblewyrm',
    enemyLevel: 9,
    enemyMaxHp: 175,
    enemyAttack: 25,
    enemyIntent: 'Knightly Bash (25 dmg)',
    cardUsedId: 'card_blueprint_forge',
    objectiveTitle: 'Craft a Dragon Blueprint',
    objectiveDescription:
      'Create a class named Dragon with power = 60, instantiate an object spark from it, and print 60!',
    rewardXp: 150,
    rewardCoins: 80,
    unlockCardId: 'card_blueprint_forge',
    unlockCreatureId: 'bramblewyrm',
    python: {
      starterCode:
        '# Define a Dragon class with attribute power = 60\nclass Dragon:\n    power = 0\n\nspark = Dragon()\nprint(spark.power)\n',
      solutionCode:
        'class Dragon:\n    power = 60\n\nspark = Dragon()\nprint(spark.power)\n',
      harnessCode: `
if "Dragon" not in globals():
    print("__CQ_HARNESS__:FAIL:Define a class named Dragon.")
else:
    d = Dragon()
    if getattr(d, "power", None) != 60:
        print("__CQ_HARNESS__:FAIL:Dragon().power should equal 60.")
    else:
        print("__CQ_HARNESS__:PASS")
`,
      expectedStdoutIncludes: ['60'],
      targetConceptPattern: 'class\\s+Dragon\\b',
      targetConceptName: 'class definition and object instantiation',
      efficiencyTip: 'Define class Dragon: and create spark = Dragon().',
      fieldGuide: {
        conceptTitle: 'Classes & Objects',
        conceptTag: 'Level 9 · OOP Classes',
        summary:
          'A class is a blueprint describing what data and abilities a creature has, and an object is a real creature stamped out from that blueprint.',
        analogy:
          'A class is a cookie cutter shaped like a Dragon; each object (spark = Dragon()) is an individual cookie you can summon into battle!',
        demoType: 'oop',
        syntaxTitle: 'class Dragon:\n    power = 60\nspark = Dragon()',
        exampleCode: 'class Shield:\n    defense = 40\nward = Shield()\nprint(ward.defense)',
        lineByLine: [
          { code: 'class Dragon:', explanation: 'Begins the blueprint named Dragon (capitalized by convention).' },
          { code: 'spark = Dragon()', explanation: 'Instantiates a real Dragon object named spark.' },
        ],
        knowledgeCheck: {
          question: 'What is the relationship between a class and an object?',
          options: ['A class is the blueprint; an object is an instance created from it', 'They are unrelated', 'Objects cannot store attributes'],
          correctIndex: 0,
          explanation: 'Classes serve as templates from which objects (instances) are created.',
        },
        introduction: {
          whatIsIt:
            'Object-Oriented Programming (OOP) organizes code around "objects" that bundle data (attributes like hp and power) and behavior (methods like attack) together under a class blueprint.',
          whyUseIt:
            'In a creature RPG, tracking 12 creatures using separate disconnected variables gets messy fast. A Creature class lets you define the structure once and create hundreds of distinct creatures effortlessly.',
          whenUseful:
            'Whenever your program models real or game entities—creatures, cards, items, players, or UI panels.',
          analogy:
            'Think of an architectural blueprint for a Wizard Tower. The blueprint itself isn’t a building—you use it to construct Tower A, Tower B, and Tower C!',
        },
        detailedExplanation: {
          steps: [
            '1. Use class ClassName: (PascalCase capital first letter) to declare a blueprint.',
            '2. Indented variables inside the class become attributes shared or owned by instances.',
            '3. Call ClassName() like a function to create a brand-new object instance: spark = Dragon().',
            '4. Use dot notation (spark.power) to read or modify an attribute on that object.',
          ],
          keyTerms: [
            { term: 'Class', definition: 'A reusable blueprint defining attributes and methods.' },
            { term: 'Object / Instance', definition: 'One concrete entity created from a class.' },
            { term: 'Dot Notation (.)', definition: 'Syntax used to access attributes or methods on an object.' },
          ],
          underTheHood:
            'Calling Dragon() allocates a fresh object in memory with its own attribute namespace so spark and ember can evolve independently.',
          commonMistakes: [
            'Forgetting parentheses when instantiating: spark = Dragon sets spark to the class itself instead of an object!',
            'Reading power without the object prefix inside outside code (write spark.power, not power).',
          ],
        },
        syntaxGuide: {
          syntaxPattern: 'class Dragon:\n    power = 60\n\nspark = Dragon()\nprint(spark.power)',
          symbolBreakdown: [
            { symbol: 'class Name:', meaning: 'Declares a class blueprint.' },
            { symbol: 'Name()', meaning: 'Instantiates a new object from the class.' },
            { symbol: 'obj.attr', meaning: 'Reads attr belonging to obj.' },
          ],
          pythonVsCppDiff: [
            'Python classes are open by default and end blocks by indentation; C++ classes default members to private and end with };.',
          ],
          commonSyntaxErrors: [
            'NameError: name "power" is not defined -> Access attributes via spark.power.',
          ],
        },
        workedExamples: [
          {
            tier: 'Beginner',
            title: 'Creating a Simple Spell Class',
            code: 'class Spell:\n    cost = 2\n\nfireball = Spell()\nprint(fireball.cost)',
            lineByLine: [
              { code: 'class Spell:', explanation: 'Defines blueprint Spell.' },
              { code: 'fireball = Spell()', explanation: 'Builds one Spell object.' },
            ],
            expectedOutput: '2',
            howOutputIsProduced: 'fireball looks up cost from the Spell blueprint and prints 2.',
          },
          {
            tier: 'Intermediate',
            title: 'Modifying One Instance Without Changing Another',
            code: 'class Creature:\n    hp = 100\n\na = Creature()\nb = Creature()\na.hp = 65\nprint(a.hp, b.hp)',
            lineByLine: [
              { code: 'a.hp = 65', explanation: 'Sets an attribute directly on instance a.' },
              { code: 'print(a.hp, b.hp)', explanation: 'b still reads 100 while a is 65.' },
            ],
            expectedOutput: '65 100',
            howOutputIsProduced: 'Each object keeps its own state independently.',
          },
          {
            tier: 'Battle Practical',
            title: 'Dragon Blueprint Power Check',
            code: 'class Dragon:\n    power = 60\n\nspark = Dragon()\nprint(spark.power)',
            lineByLine: [
              { code: 'spark = Dragon()', explanation: 'Summons spark from Dragon.' },
              { code: 'print(spark.power)', explanation: 'Prints 60.' },
            ],
            expectedOutput: '60',
            howOutputIsProduced: 'Reads spark.power and outputs 60.',
          },
        ],
        practice: {
          predictOutput: {
            prompt: 'What does this code print?',
            code: 'class Potion:\n    heal = 40\np = Potion()\np.heal = 55\nprint(p.heal)',
            options: ['55', '40', 'Potion'],
            correctIndex: 0,
            explanation: 'p.heal = 55 updates p’s heal value to 55.',
          },
          fillBlank: {
            prompt: 'Instantiate a new Creature object stored in hero.',
            templateBefore: 'hero = Creature',
            templateAfter: '',
            acceptedAnswers: ['()'],
            hint: 'Parentheses call the class to construct an object.',
            explanation: 'Creature() creates a new Creature instance.',
          },
          findError: {
            prompt: 'Why does print(defense) fail in this class usage?',
            buggyCode: 'class Shield:\n    defense = 30\ns = Shield()\nprint(defense)',
            options: [
              'defense belongs to the Shield object—read s.defense instead of bare defense',
              'class Shield needs parentheses at the top',
              'print() cannot display integers',
            ],
            correctIndex: 0,
            explanation: 'Attributes defined inside a class belong to instances, so access s.defense rather than bare defense.',
          },
          miniCoding: {
            prompt: 'Define class Knight with atk = 45, create k = Knight(), and print k.atk.',
            starterCode: 'class Knight:\n    atk = 0\n\nk = Knight()\nprint(k.atk)\n',
            solutionCode: 'class Knight:\n    atk = 45\n\nk = Knight()\nprint(k.atk)\n',
            expectedStdoutIncludes: ['45'],
            hint: 'Set atk = 45 inside class Knight.',
          },
          knowledgeCheck: {
            question: 'What is the relationship between a class and an object?',
            options: ['A class is the blueprint; an object is an instance created from it', 'They are unrelated', 'Objects cannot store attributes'],
            correctIndex: 0,
            explanation: 'Classes act as blueprints for creating objects.',
          },
        },
      },
    },
    cpp: {
      starterCode:
        '#include <iostream>\n\nclass Dragon {\npublic:\n    int power = 0;\n};\n\nint main() {\n    Dragon spark;\n    // Set spark.power = 60 and print it\n    std::cout << spark.power << std::endl;\n    return 0;\n}\n',
      solutionCode:
        '#include <iostream>\n\nclass Dragon {\npublic:\n    int power = 60;\n};\n\nint main() {\n    Dragon spark;\n    std::cout << spark.power << std::endl;\n    return 0;\n}\n',
      expectedStdoutIncludes: ['60'],
      targetConceptPattern: 'class\\s+Dragon\\b',
      targetConceptName: 'C++ class and public member',
      efficiencyTip: 'Mark class Dragon members public: and remember the trailing semicolon };.',
      fieldGuide: {
        conceptTitle: 'Classes & Objects in C++',
        conceptTag: 'Level 9 · C++ Classes',
        summary:
          'C++ classes define blueprints bundling data and methods. Members are private by default unless you write public:.',
        analogy:
          'public: unlocks the courtyard gate so code in main() can read and update spark.power!',
        demoType: 'oop',
        syntaxTitle: 'class Dragon {\npublic:\n    int power = 60;\n};',
        exampleCode: 'class Shield {\npublic:\n    int defense = 40;\n};',
        lineByLine: [
          { code: 'public:', explanation: 'Allows outside functions like main() to access members.' },
          { code: '};', explanation: 'C++ class definitions MUST end with a semicolon after }!' },
        ],
        knowledgeCheck: {
          question: 'Why do we write public: inside a C++ class?',
          options: ['So code outside the class can access those members', 'To speed up loops', 'To delete variables'],
          correctIndex: 0,
          explanation: 'C++ class members default to private unless placed under public:.',
        },
        introduction: {
          whatIsIt:
            'A C++ class creates a custom composite data type combining fields (member variables) and methods (member functions).',
          whyUseIt:
            'High-performance game engines build entities, physics bodies, and cards as C++ classes with zero runtime overhead.',
          whenUseful:
            'Whenever related fields belong together as one cohesive concept.',
          analogy:
            'Think of class Dragon as designing your own custom C++ variable type right alongside int and std::string.',
        },
        detailedExplanation: {
          steps: [
            '1. Write class Dragon { ... }; (notice the closing semicolon };!).',
            '2. Put public: at the top when outside code needs direct access to attributes or methods.',
            '3. Instantiate an object inside main() like any variable: Dragon spark; (no parentheses needed when no arguments!).',
            '4. Access fields with dot notation: spark.power = 60;.',
          ],
          keyTerms: [
            { term: 'public:', definition: 'Access specifier allowing external code to read/call members.' },
            { term: 'Member Variable', definition: 'A variable declared inside a class.' },
            { term: '};', definition: 'Mandatory semicolon at the end of a C++ class definition.' },
          ],
          underTheHood:
            'In C++, an object Dragon spark sits directly on the stack with exact memory layout determined at compile time.',
          commonMistakes: [
            'Forgetting the semicolon after the closing brace }; of a class!',
            'Forgetting public: and getting "error: power is a private member of Dragon".',
          ],
        },
        syntaxGuide: {
          syntaxPattern: 'class Knight {\npublic:\n    int atk = 45;\n};\n\nKnight k;\nstd::cout << k.atk << std::endl;',
          symbolBreakdown: [
            { symbol: 'public:', meaning: 'Makes following members accessible externally.' },
            { symbol: '};', meaning: 'Ends the class declaration.' },
          ],
          pythonVsCppDiff: [
            'Python writes spark = Dragon(); C++ declares Dragon spark; like a typed variable.',
            'C++ requires }; after the class block and explicit public:/private: sections.',
          ],
          commonSyntaxErrors: [
            'error: expected ";" after class -> Add ; right after }.',
            'error: "power" is a private member -> Add public: above int power.',
          ],
        },
        workedExamples: [
          {
            tier: 'Beginner',
            title: 'Defining a Basic Class',
            code: '#include <iostream>\n\nclass Spell {\npublic:\n    int cost = 2;\n};\n\nint main() {\n    Spell fireball;\n    std::cout << fireball.cost << std::endl;\n    return 0;\n}',
            lineByLine: [
              { code: 'class Spell {', explanation: 'Declares blueprint.' },
              { code: 'Spell fireball;', explanation: 'Constructs a Spell instance.' },
            ],
            expectedOutput: '2',
            howOutputIsProduced: 'Reads fireball.cost -> 2.',
          },
          {
            tier: 'Intermediate',
            title: 'Two Separate Object Instances',
            code: '#include <iostream>\n\nclass Creature {\npublic:\n    int hp = 100;\n};\n\nint main() {\n    Creature a;\n    Creature b;\n    a.hp = 65;\n    std::cout << a.hp << " " << b.hp << std::endl;\n    return 0;\n}',
            lineByLine: [
              { code: 'a.hp = 65;', explanation: 'Modifies only object a.' },
            ],
            expectedOutput: '65 100',
            howOutputIsProduced: 'a and b each own separate hp memory.',
          },
          {
            tier: 'Battle Practical',
            title: 'Dragon Blueprint in Battle',
            code: '#include <iostream>\n\nclass Dragon {\npublic:\n    int power = 60;\n};\n\nint main() {\n    Dragon spark;\n    std::cout << spark.power << std::endl;\n    return 0;\n}',
            lineByLine: [
              { code: 'Dragon spark;', explanation: 'Instantiates Dragon.' },
            ],
            expectedOutput: '60',
            howOutputIsProduced: 'Prints 60.',
          },
        ],
        practice: {
          predictOutput: {
            prompt: 'What does this C++ program output?',
            code: '#include <iostream>\nclass Shield { public: int def = 30; };\nint main() {\n    Shield s; s.def = 50;\n    std::cout << s.def << std::endl;\n    return 0;\n}',
            options: ['50', '30', 'Compile error'],
            correctIndex: 0,
            explanation: 's.def starts at 30, updates to 50, and prints 50.',
          },
          fillBlank: {
            prompt: 'Make the atk member accessible from main().',
            templateBefore: 'class Hero {\n',
            templateAfter: '\n    int atk = 20;\n};',
            acceptedAnswers: ['public:'],
            hint: 'Access keyword followed by a colon.',
            explanation: 'public: exposes atk to outside code.',
          },
          findError: {
            prompt: 'Why does this class fail to compile?',
            buggyCode: 'class Rune {\npublic:\n    int val = 10;\n}',
            options: ['Missing semicolon ; after closing brace }', 'val cannot be 10', 'Needs parentheses after Rune'],
            correctIndex: 0,
            explanation: 'C++ class definitions must end with };.',
          },
          miniCoding: {
            prompt: 'Set class Knight’s atk to 45 and print k.atk in main().',
            starterCode: '#include <iostream>\n\nclass Knight {\npublic:\n    int atk = 0;\n};\n\nint main() {\n    Knight k;\n    std::cout << k.atk << std::endl;\n    return 0;\n}\n',
            solutionCode: '#include <iostream>\n\nclass Knight {\npublic:\n    int atk = 45;\n};\n\nint main() {\n    Knight k;\n    std::cout << k.atk << std::endl;\n    return 0;\n}\n',
            expectedStdoutIncludes: ['45'],
            hint: 'Change int atk = 0; to int atk = 45;.',
          },
          knowledgeCheck: {
            question: 'Why do we write public: inside a C++ class?',
            options: ['So code outside the class can access those members', 'To speed up loops', 'To delete variables'],
            correctIndex: 0,
            explanation: 'C++ class members default to private unless placed under public:.',
          },
        },
      },
    },
  },

  // =========================================================
  // LEVEL 10 — OOP: CONSTRUCTORS
  // =========================================================
  {
    id: 'w2_constructors',
    worldId: 2,
    regionOrder: 10,
    conceptId: 'oop_constructors',
    requiredConcepts: ['oop_classes', 'oop_constructors'],
    regionName: 'Hall of Constructors',
    mapCoords: { x: 56, y: 36 },
    encounterType: 'wild',
    enemyName: 'Wild Gearfin',
    enemyCreatureId: 'gearfin',
    enemyLevel: 10,
    enemyMaxHp: 185,
    enemyAttack: 26,
    enemyIntent: 'Brass Surge (26 dmg)',
    cardUsedId: 'card_constructor_summon',
    objectiveTitle: 'Initialize With a Constructor',
    objectiveDescription:
      'Give Dragon a constructor (__init__ in Python / Dragon(n, p) in C++) and create Dragon("Ignis", 80), printing "Ignis: 80"!',
    rewardXp: 165,
    rewardCoins: 85,
    unlockCreatureId: 'gearfin',
    python: {
      starterCode:
        'class Dragon:\n    def __init__(self, name, power):\n        # Store self.name and self.power\n        pass\n\nd = Dragon("Ignis", 80)\nprint(f"{d.name}: {d.power}")\n',
      solutionCode:
        'class Dragon:\n    def __init__(self, name, power):\n        self.name = name\n        self.power = power\n\nd = Dragon("Ignis", 80)\nprint(f"{d.name}: {d.power}")\n',
      harnessCode: `
test_d = Dragon("Volt", 95)
if getattr(test_d, "name", None) != "Volt" or getattr(test_d, "power", None) != 95:
    print("__CQ_HARNESS__:FAIL:Assign self.name = name and self.power = power inside __init__.")
else:
    print("__CQ_HARNESS__:PASS")
`,
      expectedStdoutIncludes: ['Ignis: 80'],
      targetConceptPattern: 'def\\s+__init__\\s*\\(\\s*self',
      targetConceptName: '__init__ constructor',
      efficiencyTip: 'Attach parameters to self inside __init__: self.name = name and self.power = power.',
      fieldGuide: {
        conceptTitle: 'Constructors (__init__ & self)',
        conceptTag: 'Level 10 · Constructors',
        summary:
          'A constructor (__init__) automatically runs when an object is born so every new creature starts with its own custom name and stats.',
        analogy:
          'When you hatch an egg via Dragon("Ignis", 80), __init__ stamps "Ignis" and 80 directly onto that newborn dragon (self)!',
        demoType: 'oop',
        syntaxTitle: 'def __init__(self, name, power):\n    self.name = name\n    self.power = power',
        exampleCode: 'class Pet:\n    def __init__(self, name):\n        self.name = name',
        lineByLine: [
          { code: '__init__', explanation: 'Double underscores ("dunder init") runs automatically on instantiation.' },
          { code: 'self', explanation: 'Refers to the specific object currently being created.' },
          { code: 'self.name = name', explanation: 'Saves the argument onto this specific object.' },
        ],
        knowledgeCheck: {
          question: 'When does __init__ run in Python?',
          options: ['Automatically when a new object is created', 'Only when the program ends', 'Never automatically'],
          correctIndex: 0,
          explanation: '__init__ executes automatically whenever you call Dragon("Ignis", 80).',
        },
        introduction: {
          whatIsIt:
            'A constructor is a special setup method inside a class that automatically initializes a brand-new object’s starting data the instant it is created.',
          whyUseIt:
            'Without a constructor, you’d have to write 4 extra lines setting d.name, d.power, d.hp after creating every object—and it’s easy to forget one!',
          whenUseful:
            'Almost every real-world class uses a constructor so objects are valid and ready right from line 1.',
          analogy:
            'Like a custom creature factory: pass ("Ignis", 80) into the machine, and out steps a fully configured dragon.',
        },
        detailedExplanation: {
          steps: [
            '1. Name the method __init__ (two underscores before and two after init).',
            '2. Always put self as the VERY FIRST parameter—Python passes the new object automatically into self.',
            '3. Write self.attribute = parameter to save values onto the object instead of letting them vanish as local variables.',
            '4. Pass the matching arguments when instantiating: d = Dragon("Ignis", 80).',
          ],
          keyTerms: [
            { term: 'Constructor', definition: 'Method automatically invoked to initialize a new object.' },
            { term: 'self', definition: 'The reference to the current object instance inside class methods.' },
            { term: 'Instance Attribute', definition: 'Data stored uniquely on one object (self.power).' },
          ],
          underTheHood:
            'Dragon("Ignis", 80) creates an empty object in memory, calls Dragon.__init__(empty_obj, "Ignis", 80), and returns empty_obj.',
          commonMistakes: [
            'Forgetting self as the first parameter of __init__.',
            'Writing name = name instead of self.name = name—without self., the value isn’t saved on the object!',
            'Typing single underscores (_init_) instead of double underscores (__init__).',
          ],
        },
        syntaxGuide: {
          syntaxPattern: 'class Card:\n    def __init__(self, title, cost):\n        self.title = title\n        self.cost = cost',
          symbolBreakdown: [
            { symbol: '__init__', meaning: 'Two underscores each side.' },
            { symbol: 'self.x = x', meaning: 'Stores x on the instance.' },
          ],
          pythonVsCppDiff: [
            'Python names all constructors __init__(self, ...); C++ names the constructor identically to the class name (Dragon(...)).',
          ],
          commonSyntaxErrors: [
            'AttributeError: "Dragon" object has no attribute "name" -> You forgot self. before name = name.',
          ],
        },
        workedExamples: [
          {
            tier: 'Beginner',
            title: 'Single-Attribute Constructor',
            code: 'class Hero:\n    def __init__(self, name):\n        self.name = name\n\nh = Hero("Aria")\nprint(h.name)',
            lineByLine: [
              { code: 'def __init__(self, name):', explanation: 'Accepts name on creation.' },
              { code: 'self.name = name', explanation: 'Attaches "Aria" to h.' },
            ],
            expectedOutput: 'Aria',
            howOutputIsProduced: 'h.name evaluates to "Aria".',
          },
          {
            tier: 'Intermediate',
            title: 'Two Distinct Dragons from One Blueprint',
            code: 'class Dragon:\n    def __init__(self, name, power):\n        self.name = name\n        self.power = power\n\na = Dragon("Ignis", 80)\nb = Dragon("Frost", 65)\nprint(a.name, a.power, "|", b.name, b.power)',
            lineByLine: [
              { code: 'a = Dragon("Ignis", 80)', explanation: 'Stores Ignis/80 on a.' },
              { code: 'b = Dragon("Frost", 65)', explanation: 'Stores Frost/65 on b.' },
            ],
            expectedOutput: 'Ignis 80 | Frost 65',
            howOutputIsProduced: 'Each instance has its own self attributes.',
          },
          {
            tier: 'Battle Practical',
            title: 'Summoning Ignis (Power 80)',
            code: 'class Dragon:\n    def __init__(self, name, power):\n        self.name = name\n        self.power = power\n\nd = Dragon("Ignis", 80)\nprint(f"{d.name}: {d.power}")',
            lineByLine: [
              { code: 'print(f"{d.name}: {d.power}")', explanation: 'Formats both fields cleanly.' },
            ],
            expectedOutput: 'Ignis: 80',
            howOutputIsProduced: 'Outputs Ignis: 80.',
          },
        ],
        practice: {
          predictOutput: {
            prompt: 'What does this code print?',
            code: 'class Gem:\n    def __init__(self, v):\n        self.val = v * 2\ng = Gem(15)\nprint(g.val)',
            options: ['30', '15', 'Error'],
            correctIndex: 0,
            explanation: '__init__ can compute expressions too: 15 * 2 = 30 is saved to g.val.',
          },
          fillBlank: {
            prompt: 'Fill in the special Python constructor method name.',
            templateBefore: 'def ',
            templateAfter: '(self, hp):\n    self.hp = hp',
            acceptedAnswers: ['__init__'],
            hint: 'Double underscore + init + double underscore.',
            explanation: '__init__ is Python’s constructor method.',
          },
          findError: {
            prompt: 'Why will print(w.mana) raise AttributeError?',
            buggyCode: 'class Wizard:\n    def __init__(self, mana):\n        mana = mana\nw = Wizard(50)\nprint(w.mana)',
            options: ['Missing self. on self.mana = mana', '50 is too small', 'Wizard needs parentheses in class line'],
            correctIndex: 0,
            explanation: 'Write self.mana = mana so mana is saved onto the instance.',
          },
          miniCoding: {
            prompt: 'Create class Potion with __init__(self, heal) saving self.heal = heal, then print Potion(45).heal.',
            starterCode: 'class Potion:\n    def __init__(self, heal):\n        pass\n\np = Potion(45)\nprint(p.heal)\n',
            solutionCode: 'class Potion:\n    def __init__(self, heal):\n        self.heal = heal\n\np = Potion(45)\nprint(p.heal)\n',
            expectedStdoutIncludes: ['45'],
            hint: 'Replace pass with self.heal = heal.',
          },
          knowledgeCheck: {
            question: 'When does __init__ run in Python?',
            options: ['Automatically when a new object is created', 'Only when the program ends', 'Never automatically'],
            correctIndex: 0,
            explanation: '__init__ runs automatically during object instantiation.',
          },
        },
      },
    },
    cpp: {
      starterCode:
        '#include <iostream>\n#include <string>\n\nclass Dragon {\npublic:\n    std::string name;\n    int power;\n    Dragon(std::string n, int p) {\n        // Initialize name and power\n    }\n};\n\nint main() {\n    Dragon d("Ignis", 80);\n    std::cout << d.name << ": " << d.power << std::endl;\n    return 0;\n}\n',
      solutionCode:
        '#include <iostream>\n#include <string>\n\nclass Dragon {\npublic:\n    std::string name;\n    int power;\n    Dragon(std::string n, int p) : name(n), power(p) {}\n};\n\nint main() {\n    Dragon d("Ignis", 80);\n    std::cout << d.name << ": " << d.power << std::endl;\n    return 0;\n}\n',
      expectedStdoutIncludes: ['Ignis: 80'],
      targetConceptPattern: 'Dragon\\s*\\(',
      targetConceptName: 'C++ constructor',
      efficiencyTip: 'Use a member initializer list : name(n), power(p) {} or assign inside the constructor body.',
      fieldGuide: {
        conceptTitle: 'Constructors in C++',
        conceptTag: 'Level 10 · C++ Constructors',
        summary:
          'A C++ constructor has the EXACT same name as its class and has NO return type (not even void).',
        analogy:
          'Dragon(n, p) is the summoning ritual stamped directly onto the Dragon class that initializes every new dragon at creation!',
        demoType: 'oop',
        syntaxTitle: 'Dragon(std::string n, int p) : name(n), power(p) {}',
        exampleCode: 'class Hero {\npublic:\n    int hp;\n    Hero(int h) : hp(h) {}\n};',
        lineByLine: [
          { code: 'Dragon(...)', explanation: 'Exact class name, zero return type.' },
          { code: ': name(n), power(p)', explanation: 'Initializer list sets members cleanly right at construction.' },
        ],
        knowledgeCheck: {
          question: 'How is a constructor named in C++?',
          options: ['The exact same name as the class', 'Always __init__', 'Always create()'],
          correctIndex: 0,
          explanation: 'C++ constructors always share the exact class name and omit any return type.',
        },
        introduction: {
          whatIsIt:
            'A C++ constructor is a special member function sharing the class’s name that runs automatically whenever an object is declared.',
          whyUseIt:
            'It guarantees C++ member variables never stay uninitialized with garbage memory!',
          whenUseful:
            'Any time an object needs starting parameters like name, HP, or power.',
          analogy:
            'Think of a constructor as the birth certificate stamping name and stats the moment Dragon d("Ignis", 80); is born.',
        },
        detailedExplanation: {
          steps: [
            '1. Place the constructor under public: so external code can construct objects.',
            '2. Give it the exact same name as the class and NO return type.',
            '3. Initialize fields via member initializer list : name(n), power(p) {} (fastest!) or inside { name = n; power = p; }.',
            '4. Construct objects in main() with Dragon d("Ignis", 80);.',
          ],
          keyTerms: [
            { term: 'Initializer List', definition: 'Syntax : field(arg) after constructor parentheses that initializes members directly.' },
            { term: 'No Return Type', definition: 'Constructors do NOT specify int or void before their name.' },
          ],
          underTheHood:
            'Member initializer lists construct fields in place directly instead of default-initializing and then reassigning them.',
          commonMistakes: [
            'Putting void in front of a constructor (void Dragon(...) turns it into a normal function instead of a constructor!).',
            'Putting the constructor under private: accidentally.',
          ],
        },
        syntaxGuide: {
          syntaxPattern: 'class Card {\npublic:\n    int cost;\n    Card(int c) : cost(c) {}\n};',
          symbolBreakdown: [
            { symbol: ': field(val)', meaning: 'Initializes member field with val before { } runs.' },
          ],
          pythonVsCppDiff: [
            'Python uses __init__(self, ...); C++ uses ClassName(...) with no self parameter.',
          ],
          commonSyntaxErrors: [
            'error: return type specification for constructor invalid -> Remove void/int before ClassName().',
          ],
        },
        workedExamples: [
          {
            tier: 'Beginner',
            title: 'Simple Hero Constructor',
            code: '#include <iostream>\n\nclass Hero {\npublic:\n    int hp;\n    Hero(int h) : hp(h) {}\n}; \n\nint main() {\n    Hero aria(120);\n    std::cout << aria.hp << std::endl;\n    return 0;\n}',
            lineByLine: [
              { code: 'Hero(int h) : hp(h) {}', explanation: 'Sets hp to h upon construction.' },
            ],
            expectedOutput: '120',
            howOutputIsProduced: 'aria.hp prints 120.',
          },
          {
            tier: 'Intermediate',
            title: 'Multiple Objects with Different Stats',
            code: '#include <iostream>\n#include <string>\n\nclass Gem {\npublic:\n    std::string color;\n    int bonus;\n    Gem(std::string c, int b) : color(c), bonus(b) {}\n};\n\nint main() {\n    Gem g1("Ruby", 15);\n    Gem g2("Sapphire", 25);\n    std::cout << g1.color << ":" << g1.bonus << " " << g2.color << ":" << g2.bonus << std::endl;\n    return 0;\n}',
            lineByLine: [
              { code: 'Gem g1("Ruby", 15);', explanation: 'Creates two independent objects cleanly.' },
            ],
            expectedOutput: 'Ruby:15 Sapphire:25',
            howOutputIsProduced: 'Both Gem objects store their own values.',
          },
          {
            tier: 'Battle Practical',
            title: 'Ignis Dragon Summon',
            code: '#include <iostream>\n#include <string>\n\nclass Dragon {\npublic:\n    std::string name;\n    int power;\n    Dragon(std::string n, int p) : name(n), power(p) {}\n};\n\nint main() {\n    Dragon d("Ignis", 80);\n    std::cout << d.name << ": " << d.power << std::endl;\n    return 0;\n}',
            lineByLine: [
              { code: 'Dragon d("Ignis", 80);', explanation: 'Initializes name="Ignis" and power=80.' },
            ],
            expectedOutput: 'Ignis: 80',
            howOutputIsProduced: 'Outputs Ignis: 80.',
          },
        ],
        practice: {
          predictOutput: {
            prompt: 'What does this C++ snippet print?',
            code: '#include <iostream>\nclass Gem { public: int v; Gem(int x) : v(x * 2) {} };\nint main() { Gem g(15); std::cout << g.v << std::endl; return 0; }',
            options: ['30', '15', '0'],
            correctIndex: 0,
            explanation: 'Constructor computes 15 * 2 = 30 and assigns v.',
          },
          fillBlank: {
            prompt: 'Complete the constructor header for class Spell.',
            templateBefore: 'class Spell {\npublic:\n    int cost;\n    ',
            templateAfter: '(int c) : cost(c) {}\n};',
            acceptedAnswers: ['Spell'],
            hint: 'Must match the class name identically.',
            explanation: 'C++ constructors share the exact class name: Spell(int c).',
          },
          findError: {
            prompt: 'What breaks this C++ constructor?',
            buggyCode: 'class Orb {\npublic:\n    int lvl;\n    void Orb(int l) { lvl = l; }\n};',
            options: ['Constructors must NOT have a return type like void', 'Missing self', 'lvl must be string'],
            correctIndex: 0,
            explanation: 'Remove void—constructors never declare a return type.',
          },
          miniCoding: {
            prompt: 'Finish Potion(int h) to initialize heal = h so Potion p(45); prints 45.',
            starterCode: '#include <iostream>\n\nclass Potion {\npublic:\n    int heal = 0;\n    Potion(int h) {\n        // Set heal\n    }\n};\n\nint main() {\n    Potion p(45);\n    std::cout << p.heal << std::endl;\n    return 0;\n}\n',
            solutionCode: '#include <iostream>\n\nclass Potion {\npublic:\n    int heal = 0;\n    Potion(int h) : heal(h) {}\n};\n\nint main() {\n    Potion p(45);\n    std::cout << p.heal << std::endl;\n    return 0;\n}\n',
            expectedStdoutIncludes: ['45'],
            hint: 'Set heal = h; inside Potion(int h) or use : heal(h).',
          },
          knowledgeCheck: {
            question: 'How is a constructor named in C++?',
            options: ['The exact same name as the class', 'Always __init__', 'Always create()'],
            correctIndex: 0,
            explanation: 'C++ constructors always share the exact class name.',
          },
        },
      },
    },
  },

  // =========================================================
  // LEVEL 11 — OOP: ENCAPSULATION & METHODS
  // =========================================================
  {
    id: 'w2_encapsulation',
    worldId: 2,
    regionOrder: 11,
    conceptId: 'oop_encapsulation',
    requiredConcepts: ['oop_classes', 'oop_constructors', 'oop_encapsulation'],
    regionName: 'Scriptorium Tower',
    mapCoords: { x: 64, y: 48 },
    encounterType: 'trainer',
    enemyName: 'Archivist Lyra',
    enemyCreatureId: 'solawing',
    enemyLevel: 11,
    enemyMaxHp: 205,
    enemyAttack: 28,
    enemyIntent: 'Rune Seal (28 dmg)',
    cardUsedId: 'card_vault_shield',
    objectiveTitle: 'Encapsulation & Safe Methods',
    objectiveDescription:
      'Protect shield energy! Add a charge(amount) method that safely adds energy capped at 100 and prints 100 when starting at 40 and charging 80.',
    rewardXp: 180,
    rewardCoins: 95,
    python: {
      starterCode:
        'class Guardian:\n    def __init__(self):\n        self._energy = 40\n\n    def charge(self, amount):\n        # Add amount to self._energy, capping at 100\n        pass\n\n    def get_energy(self):\n        return self._energy\n\ng = Guardian()\ng.charge(80)\nprint(g.get_energy())\n',
      solutionCode:
        'class Guardian:\n    def __init__(self):\n        self._energy = 40\n\n    def charge(self, amount):\n        self._energy = min(100, self._energy + amount)\n\n    def get_energy(self):\n        return self._energy\n\ng = Guardian()\ng.charge(80)\nprint(g.get_energy())\n',
      harnessCode: `
g2 = Guardian()
g2.charge(20)
if g2.get_energy() != 60:
    print("__CQ_HARNESS__:FAIL:charge(20) from 40 should become 60.")
else:
    g2.charge(90)
    if g2.get_energy() != 100:
        print("__CQ_HARNESS__:FAIL:Energy must be capped at 100.")
    else:
        print("__CQ_HARNESS__:PASS")
`,
      expectedStdoutIncludes: ['100'],
      targetConceptPattern: 'def\\s+charge\\s*\\(',
      targetConceptName: 'encapsulated method with bounds check',
      efficiencyTip: 'Clamp self._energy inside charge() using min(100, self._energy + amount).',
      fieldGuide: {
        conceptTitle: 'Methods & Encapsulation',
        conceptTag: 'Level 11 · Encapsulation',
        summary:
          'Encapsulation keeps internal data safe behind controlled methods so rules—like "energy can never exceed 100 or drop below 0"—are always enforced.',
        analogy:
          'Like a potion flask with an automatic overflow valve: no matter how much energy you pour in via charge(80), it safely stops at 100!',
        demoType: 'oop',
        syntaxTitle: 'self._energy = min(100, self._energy + amount)',
        exampleCode: 'def heal(self, pts):\n    self._hp = min(self._max, self._hp + pts)',
        lineByLine: [
          { code: 'self._energy', explanation: 'Single underscore signals "internal—do not edit directly outside the class".' },
          { code: 'min(100, ...)', explanation: 'Caps energy safely at 100.' },
        ],
        knowledgeCheck: {
          question: 'Why do classes expose methods like charge() instead of letting outside code overwrite fields directly?',
          options: ['To enforce rules and prevent invalid states', 'Because Python forbids numbers', 'To make programs slower'],
          correctIndex: 0,
          explanation: 'Encapsulation enforces invariants such as keeping HP/energy within valid bounds.',
        },
        introduction: {
          whatIsIt:
            'Encapsulation means bundling data together with the methods that safely read or modify it, while hiding delicate internal details from outside tampering.',
          whyUseIt:
            'If any line in a huge RPG could write creature.hp = -9999 or energy = 5000, rules would constantly break. Methods like take_damage() and charge() act as gatekeepers.',
          whenUseful:
            'Whenever an attribute has valid limits, side effects, or invariants (health, mana, bank balance, cooldown timers).',
          analogy:
            'Think of an ATM machine: you cannot reach inside the cash drawer directly—you use withdraw() and deposit() which check your balance first!',
        },
        detailedExplanation: {
          steps: [
            '1. Prefix internal attributes with an underscore (self._energy) in Python as a clear signal: "private to this class".',
            '2. Write getter/action methods (def charge(self, amount):, def get_energy(self):) inside the class.',
            '3. Enforce safety checks inside those methods—such as min(100, ...) or max(0, ...).',
            '4. Call methods on objects using dot syntax: g.charge(80).',
          ],
          keyTerms: [
            { term: 'Encapsulation', definition: 'Hiding internal state and exposing safe, rule-enforcing methods.' },
            { term: 'Method', definition: 'A function defined inside a class whose first parameter is self.' },
            { term: 'Invariant', definition: 'A rule that must always stay true (e.g., 0 <= energy <= 100).' },
          ],
          underTheHood:
            'Calling g.charge(80) automatically passes g as self, letting the method update g._energy safely.',
          commonMistakes: [
            'Forgetting self as the first parameter of a method inside a class.',
            'Allowing negative amounts or forgetting the cap check.',
          ],
        },
        syntaxGuide: {
          syntaxPattern: 'class Tank:\n    def __init__(self):\n        self._hp = 50\n    def heal(self, x):\n        self._hp = min(100, self._hp + x)',
          symbolBreakdown: [
            { symbol: 'self._attr', meaning: 'Python convention for internal/protected attributes.' },
            { symbol: 'min(cap, val)', meaning: 'Never goes above cap.' },
          ],
          pythonVsCppDiff: [
            'Python uses _attr naming conventions; C++ enforces private: strictly at compile time.',
          ],
          commonSyntaxErrors: [
            'TypeError: charge() takes 1 positional argument but 2 were given -> You forgot self in def charge(self, amount):!',
          ],
        },
        workedExamples: [
          {
            tier: 'Beginner',
            title: 'Adding a Simple Method to a Class',
            code: 'class Creature:\n    def __init__(self, hp):\n        self._hp = hp\n    def show_hp(self):\n        print(self._hp)\n\nc = Creature(90)\nc.show_hp()',
            lineByLine: [
              { code: 'def show_hp(self):', explanation: 'Reads self._hp on that instance.' },
            ],
            expectedOutput: '90',
            howOutputIsProduced: 'c.show_hp() prints 90.',
          },
          {
            tier: 'Intermediate',
            title: 'Damage Clamped at Zero',
            code: 'class Shield:\n    def __init__(self, pts):\n        self._pts = pts\n    def absorb(self, dmg):\n        self._pts = max(0, self._pts - dmg)\n    def remaining(self):\n        return self._pts\n\ns = Shield(30)\ns.absorb(50)\nprint(s.remaining())',
            lineByLine: [
              { code: 'max(0, self._pts - dmg)', explanation: 'Prevents shield from dropping below 0.' },
            ],
            expectedOutput: '0',
            howOutputIsProduced: '30 - 50 clamps safely at 0.',
          },
          {
            tier: 'Battle Practical',
            title: 'Guardian Energy Cap at 100',
            code: 'class Guardian:\n    def __init__(self):\n        self._energy = 40\n    def charge(self, amount):\n        self._energy = min(100, self._energy + amount)\n    def get_energy(self):\n        return self._energy\n\ng = Guardian()\ng.charge(80)\nprint(g.get_energy())',
            lineByLine: [
              { code: 'min(100, 40 + 80)', explanation: 'Caps 120 down to 100.' },
            ],
            expectedOutput: '100',
            howOutputIsProduced: 'Prints 100.',
          },
        ],
        practice: {
          predictOutput: {
            prompt: 'What does this code print?',
            code: 'class Bag:\n    def __init__(self): self._gold = 10\n    def spend(self, x):\n        if x <= self._gold: self._gold -= x\n    def gold(self): return self._gold\nb = Bag()\nb.spend(50)\nprint(b.gold())',
            options: ['10', '-40', '50'],
            correctIndex: 0,
            explanation: 'Because 50 <= 10 is False, spend() refuses the invalid deduction and _gold stays 10.',
          },
          fillBlank: {
            prompt: 'Cap energy at 100 using Python’s built-in helper.',
            templateBefore: 'self._energy = ',
            templateAfter: '(100, self._energy + amount)',
            acceptedAnswers: ['min'],
            hint: 'Returns the smaller of 100 and the new sum.',
            explanation: 'min(100, val) clamps val so it never exceeds 100.',
          },
          findError: {
            prompt: 'Why does c.boost(10) raise TypeError?',
            buggyCode: 'class Hero:\n    def boost(amount):\n        print(amount)',
            options: ['Method is missing self as its first parameter: def boost(self, amount):', 'boost cannot print', 'Hero needs __init__'],
            correctIndex: 0,
            explanation: 'Instance methods always receive self as their first parameter.',
          },
          miniCoding: {
            prompt: 'Finish Vault.deposit(self, n) to add n to self._coins (only if n > 0), and print v.coins().',
            starterCode: 'class Vault:\n    def __init__(self):\n        self._coins = 20\n    def deposit(self, n):\n        pass\n    def coins(self):\n        return self._coins\n\nv = Vault()\nv.deposit(-50)\nv.deposit(30)\nprint(v.coins())\n',
            solutionCode: 'class Vault:\n    def __init__(self):\n        self._coins = 20\n    def deposit(self, n):\n        if n > 0:\n            self._coins += n\n    def coins(self):\n        return self._coins\n\nv = Vault()\nv.deposit(-50)\nv.deposit(30)\nprint(v.coins())\n',
            expectedStdoutIncludes: ['50'],
            hint: 'Check if n > 0: before self._coins += n.',
          },
          knowledgeCheck: {
            question: 'Why do classes expose methods like charge() instead of letting outside code overwrite fields directly?',
            options: ['To enforce rules and prevent invalid states', 'Because Python forbids numbers', 'To make programs slower'],
            correctIndex: 0,
            explanation: 'Encapsulation protects valid invariants inside the class.',
          },
        },
      },
    },
    cpp: {
      starterCode:
        '#include <iostream>\n#include <algorithm>\n\nclass Guardian {\nprivate:\n    int energy = 40;\npublic:\n    void charge(int amount) {\n        // Add amount to energy and cap at 100\n    }\n    int getEnergy() {\n        return energy;\n    }\n};\n\nint main() {\n    Guardian g;\n    g.charge(80);\n    std::cout << g.getEnergy() << std::endl;\n    return 0;\n}\n',
      solutionCode:
        '#include <iostream>\n#include <algorithm>\n\nclass Guardian {\nprivate:\n    int energy = 40;\npublic:\n    void charge(int amount) {\n        energy = std::min(100, energy + amount);\n    }\n    int getEnergy() {\n        return energy;\n    }\n};\n\nint main() {\n    Guardian g;\n    g.charge(80);\n    std::cout << g.getEnergy() << std::endl;\n    return 0;\n}\n',
      expectedStdoutIncludes: ['100'],
      targetConceptPattern: 'private:[\\s\\S]*void\\s+charge',
      targetConceptName: 'private data with public setter method',
      efficiencyTip: 'Keep energy under private: and update it safely via public void charge(int amount).',
      fieldGuide: {
        conceptTitle: 'Encapsulation in C++',
        conceptTag: 'Level 11 · C++ private & public',
        summary:
          'C++ enforces encapsulation strictly at compile time using private: for protected internal fields and public: for safe methods.',
        analogy:
          'private: locks the vault door; public methods act as the trusted guard verifying every deposit.',
        demoType: 'oop',
        syntaxTitle: 'private: int energy;\npublic: void charge(int a) { ... }',
        exampleCode: 'energy = std::min(100, energy + amount);',
        lineByLine: [
          { code: 'private:', explanation: 'Blocks external code from reading or corrupting energy directly.' },
          { code: 'std::min(100, ...)', explanation: 'Clamps energy at 100.' },
        ],
        knowledgeCheck: {
          question: 'Which keyword hides class fields from external tampering in C++?',
          options: ['private:', 'open:', 'hidden:'],
          correctIndex: 0,
          explanation: 'private: restricts access strictly to methods belonging to the class.',
        },
        introduction: {
          whatIsIt:
            'C++ encapsulation separates a class into private: internal state and a public: interface of safe methods.',
          whyUseIt:
            'Compile-time enforcement guarantees nobody on your team can accidentally bypass validation rules.',
          whenUseful:
            'Protecting creature HP, energy, inventory capacity, or internal data structures.',
          analogy:
            'You steer a car using the steering wheel and pedals (public interface) without poking pistons inside the engine (private state).',
        },
        detailedExplanation: {
          steps: [
            '1. Put internal fields under private: (actually the default in C++ classes, though writing private: explicitly is very clear).',
            '2. Put constructors, getters (getEnergy()), and mutators (charge(int amount)) under public:.',
            '3. Use <algorithm> std::min(100, ...) or if checks inside public methods to enforce invariants.',
          ],
          keyTerms: [
            { term: 'private:', definition: 'Members only visible to functions inside the same class.' },
            { term: 'Getter / Accessor', definition: 'Public method returning a private value safely (getEnergy()).' },
            { term: 'Mutator', definition: 'Public method validating and updating private state (charge()).' },
          ],
          underTheHood:
            'Access control is checked completely during compilation—private fields have zero runtime performance penalty!',
          commonMistakes: [
            'Trying to read g.energy directly from main() when energy is private.',
            'Forgetting #include <algorithm> when calling std::min or std::max.',
          ],
        },
        syntaxGuide: {
          syntaxPattern: 'class Vault {\nprivate:\n    int coins = 20;\npublic:\n    void add(int n) { if (n > 0) coins += n; }\n    int getCoins() const { return coins; }\n};',
          symbolBreakdown: [
            { symbol: 'private:', meaning: 'Blocks external access.' },
            { symbol: 'public:', meaning: 'Exposes safe API.' },
          ],
          pythonVsCppDiff: [
            'C++ compiler rejects private field access with an error; Python relies on the _underscore naming convention.',
          ],
          commonSyntaxErrors: [
            'error: "energy" is a private member of "Guardian" -> Call g.getEnergy() instead of g.energy.',
          ],
        },
        workedExamples: [
          {
            tier: 'Beginner',
            title: 'Private HP with Getter',
            code: '#include <iostream>\n\nclass Hero {\nprivate:\n    int hp = 90;\npublic:\n    int getHp() { return hp; }\n};\n\nint main() {\n    Hero h;\n    std::cout << h.getHp() << std::endl;\n    return 0;\n}',
            lineByLine: [
              { code: 'int getHp()', explanation: 'Safely returns private hp.' },
            ],
            expectedOutput: '90',
            howOutputIsProduced: 'h.getHp() returns 90.',
          },
          {
            tier: 'Intermediate',
            title: 'Clamping Shield Absorb at 0',
            code: '#include <iostream>\n#include <algorithm>\n\nclass Shield {\nprivate:\n    int pts = 30;\npublic:\n    void absorb(int d) { pts = std::max(0, pts - d); }\n    int remaining() { return pts; }\n};\n\nint main() {\n    Shield s;\n    s.absorb(50);\n    std::cout << s.remaining() << std::endl;\n    return 0;\n}',
            lineByLine: [
              { code: 'std::max(0, pts - d)', explanation: 'Clamps minimum at 0.' },
            ],
            expectedOutput: '0',
            howOutputIsProduced: 'Prints 0.',
          },
          {
            tier: 'Battle Practical',
            title: 'Guardian Energy Cap',
            code: '#include <iostream>\n#include <algorithm>\n\nclass Guardian {\nprivate:\n    int energy = 40;\npublic:\n    void charge(int a) { energy = std::min(100, energy + a); }\n    int getEnergy() { return energy; }\n};\n\nint main() {\n    Guardian g;\n    g.charge(80);\n    std::cout << g.getEnergy() << std::endl;\n    return 0;\n}',
            lineByLine: [
              { code: 'std::min(100, energy + a)', explanation: 'Caps at 100.' },
            ],
            expectedOutput: '100',
            howOutputIsProduced: 'Outputs 100.',
          },
        ],
        practice: {
          predictOutput: {
            prompt: 'What does this C++ code output?',
            code: '#include <iostream>\nclass Bag { private: int g = 10; public: void spend(int x) { if (x <= g) g -= x; } int get() { return g; } };\nint main() { Bag b; b.spend(50); std::cout << b.get() << std::endl; return 0; }',
            options: ['10', '-40', '50'],
            correctIndex: 0,
            explanation: '50 <= 10 is false, so g stays 10.',
          },
          fillBlank: {
            prompt: 'Hide the coins variable so outside code cannot alter it directly.',
            templateBefore: 'class Vault {\n',
            templateAfter: '\n    int coins = 20;\n};',
            acceptedAnswers: ['private:'],
            hint: '7-letter access specifier + colon.',
            explanation: 'private: restricts direct external modification.',
          },
          findError: {
            prompt: 'Why will main() fail to compile?',
            buggyCode: 'class Hero { private: int hp = 50; };\nint main() { Hero h; std::cout << h.hp; }',
            options: ['hp is private and cannot be read directly outside Hero', 'Hero needs a constructor', '50 is too small'],
            correctIndex: 0,
            explanation: 'Add a public getter method like getHp().',
          },
          miniCoding: {
            prompt: 'Complete deposit(int n) so positive deposits add to coins, and print 50.',
            starterCode: '#include <iostream>\n\nclass Vault {\nprivate:\n    int coins = 20;\npublic:\n    void deposit(int n) {\n        // Only add if n > 0\n    }\n    int getCoins() { return coins; }\n};\n\nint main() {\n    Vault v;\n    v.deposit(-50);\n    v.deposit(30);\n    std::cout << v.getCoins() << std::endl;\n    return 0;\n}\n',
            solutionCode: '#include <iostream>\n\nclass Vault {\nprivate:\n    int coins = 20;\npublic:\n    void deposit(int n) {\n        if (n > 0) coins += n;\n    }\n    int getCoins() { return coins; }\n};\n\nint main() {\n    Vault v;\n    v.deposit(-50);\n    v.deposit(30);\n    std::cout << v.getCoins() << std::endl;\n    return 0;\n}\n',
            expectedStdoutIncludes: ['50'],
            hint: 'Write if (n > 0) coins += n;.',
          },
          knowledgeCheck: {
            question: 'Which keyword hides class fields from external tampering in C++?',
            options: ['private:', 'open:', 'hidden:'],
            correctIndex: 0,
            explanation: 'private: restricts access strictly to methods belonging to the class.',
          },
        },
      },
    },
  },

  // =========================================================
  // LEVEL 12 — OOP: INHERITANCE & POLYMORPHISM
  // =========================================================
  {
    id: 'w2_inheritance',
    worldId: 2,
    regionOrder: 12,
    conceptId: 'oop_inheritance',
    requiredConcepts: ['oop_classes', 'oop_constructors', 'oop_encapsulation', 'oop_inheritance'],
    regionName: 'Royal Lineage Bridge',
    mapCoords: { x: 58, y: 23 },
    encounterType: 'miniboss',
    enemyName: 'Mini-Boss Aetheris',
    enemyCreatureId: 'aetheris',
    enemyLevel: 12,
    enemyMaxHp: 225,
    enemyAttack: 30,
    enemyIntent: 'Prism Reflect (30 dmg)',
    cardUsedId: 'card_polymorph_ray',
    objectiveTitle: 'Inheritance & Polymorphism',
    objectiveDescription:
      'Create a FireBeast subclass inheriting from Beast and override attack() to return "Inferno Strike!"',
    rewardXp: 210,
    rewardCoins: 110,
    unlockCardId: 'card_polymorph_ray',
    python: {
      starterCode:
        'class Beast:\n    def attack(self):\n        return "Basic Strike"\n\n# Create FireBeast inheriting from Beast and override attack()\nclass FireBeast(Beast):\n    pass\n\nf = FireBeast()\nprint(f.attack())\n',
      solutionCode:
        'class Beast:\n    def attack(self):\n        return "Basic Strike"\n\nclass FireBeast(Beast):\n    def attack(self):\n        return "Inferno Strike!"\n\nf = FireBeast()\nprint(f.attack())\n',
      harnessCode: `
if not issubclass(FireBeast, Beast):
    print("__CQ_HARNESS__:FAIL:FireBeast must inherit from Beast.")
elif FireBeast().attack() != "Inferno Strike!":
    print("__CQ_HARNESS__:FAIL:Override attack() in FireBeast to return 'Inferno Strike!'.")
else:
    print("__CQ_HARNESS__:PASS")
`,
      expectedStdoutIncludes: ['Inferno Strike!'],
      targetConceptPattern: 'class\\s+FireBeast\\s*\\(\\s*Beast\\s*\\)',
      targetConceptName: 'subclass inheritance and method override',
      efficiencyTip: 'Inherit via class FireBeast(Beast): and define def attack(self): inside it.',
      fieldGuide: {
        conceptTitle: 'Inheritance & Polymorphism',
        conceptTag: 'Level 12 · Inheritance',
        summary:
          'Inheritance lets a child class reuse a parent class’s attributes and methods while overriding specific actions—which creates Polymorphism ("many forms")!',
        analogy:
          'Every Beast knows how to attack(), yet when you ask a FireBeast to attack(), it unleashes "Inferno Strike!" while a WaterBeast unleashes "Tidal Wave!".',
        demoType: 'oop',
        syntaxTitle: 'class FireBeast(Beast):\n    def attack(self):\n        return "Inferno Strike!"',
        exampleCode: 'class WaterBeast(Beast):\n    def attack(self):\n        return "Wave!"',
        lineByLine: [
          { code: 'class FireBeast(Beast):', explanation: 'FireBeast inherits all methods from parent Beast.' },
          { code: 'def attack(self):', explanation: 'Overrides attack() with specialized behavior.' },
        ],
        knowledgeCheck: {
          question: 'What does overriding a method mean?',
          options: ['Giving a child class its own custom version of a parent method', 'Deleting the parent class', 'Looping forever'],
          correctIndex: 0,
          explanation: 'Method overriding lets subclasses customize behavior under the same method name.',
        },
        introduction: {
          whatIsIt:
            'Inheritance models an "is-a" relationship (a FireBeast IS-A Beast) so child classes automatically inherit parent capabilities and customize only what differs.',
          whyUseIt:
            'Instead of re-writing hp, name, and move logic for 100 creature species, you put shared logic in Beast once and specialize each element in subclasses!',
          whenUseful:
            'When several types share a common base interface (e.g., Card -> AttackCard / HealCard; Beast -> FireBeast / IceBeast).',
          analogy:
            'Think of a Master Creature Scroll (Beast). FireBeast photocopies everything on it and crosses out "Basic Strike" to write "Inferno Strike!" in its place.',
        },
        detailedExplanation: {
          steps: [
            '1. Put the parent class name inside parentheses: class Child(Parent):.',
            '2. Any method NOT redefined in Child is automatically inherited from Parent.',
            '3. Defining a method with the exact same name in Child overrides the parent’s version.',
            '4. Polymorphism means you can put [Beast(), FireBeast()] in one list and call .attack() on each—every creature runs its own form!',
          ],
          keyTerms: [
            { term: 'Parent / Base Class', definition: 'The general class being inherited from (Beast).' },
            { term: 'Child / Subclass', definition: 'The specialized class inheriting from a parent (FireBeast).' },
            { term: 'Polymorphism', definition: 'Same method call (.attack()) producing different behaviors depending on the object’s actual class.' },
          ],
          underTheHood:
            'When Python sees f.attack(), it checks FireBeast’s methods first; if not found, it walks up the inheritance chain to Beast.',
          commonMistakes: [
            'Forgetting (Beast) in class FireBeast(Beast):—then it isn’t a subclass!',
            'Misspelling the overridden method name (e.g., attak instead of attack).',
          ],
        },
        syntaxGuide: {
          syntaxPattern: 'class Parent:\n    def speak(self): return "..."\n\nclass Child(Parent):\n    def speak(self): return "Custom!"',
          symbolBreakdown: [
            { symbol: '(Parent)', meaning: 'Declares inheritance from Parent.' },
            { symbol: 'super()', meaning: 'Calls the parent class’s version of a method (like super().__init__).' },
          ],
          pythonVsCppDiff: [
            'Python inherits with class Child(Parent): and all methods are polymorphic automatically.',
            'C++ inherits with class Child : public Parent and requires virtual in the base class for polymorphism!',
          ],
          commonSyntaxErrors: [
            'issubclass check fails -> Put (Beast) after FireBeast.',
          ],
        },
        workedExamples: [
          {
            tier: 'Beginner',
            title: 'Inheriting Unchanged Methods',
            code: 'class Beast:\n    def breathe(self):\n        return "Ready!"\n\nclass FireBeast(Beast):\n    pass\n\nf = FireBeast()\nprint(f.breathe())',
            lineByLine: [
              { code: 'pass', explanation: 'FireBeast adds nothing new yet still inherits breathe()!' },
            ],
            expectedOutput: 'Ready!',
            howOutputIsProduced: 'Python finds breathe() on parent class Beast.',
          },
          {
            tier: 'Intermediate',
            title: 'Polymorphic Squad Loop',
            code: 'class Beast:\n    def attack(self): return "Strike"\nclass IceBeast(Beast):\n    def attack(self): return "Frost Nova"\n\nsquad = [Beast(), IceBeast()]\nfor b in squad:\n    print(b.attack())',
            lineByLine: [
              { code: 'b.attack()', explanation: 'Each object dispatches its own attack() form.' },
            ],
            expectedOutput: 'Strike\nFrost Nova',
            howOutputIsProduced: 'Polymorphism picks the right method per object type.',
          },
          {
            tier: 'Battle Practical',
            title: 'Overriding Inferno Strike',
            code: 'class Beast:\n    def attack(self):\n        return "Basic Strike"\n\nclass FireBeast(Beast):\n    def attack(self):\n        return "Inferno Strike!"\n\nprint(FireBeast().attack())',
            lineByLine: [
              { code: 'def attack(self):', explanation: 'Overrides Beast.attack().' },
            ],
            expectedOutput: 'Inferno Strike!',
            howOutputIsProduced: 'Prints Inferno Strike!.',
          },
        ],
        practice: {
          predictOutput: {
            prompt: 'What does this code print?',
            code: 'class Card: def kind(self): return "Base"\nclass Heal(Card): def kind(self): return "Restore"\nprint(Heal().kind())',
            options: ['Restore', 'Base', 'Error'],
            correctIndex: 0,
            explanation: 'Heal overrides kind(), so Heal().kind() returns "Restore".',
          },
          fillBlank: {
            prompt: 'Make BoltBeast inherit from Beast.',
            templateBefore: 'class BoltBeast',
            templateAfter: ':\n    pass',
            acceptedAnswers: ['(Beast)'],
            hint: 'Put the parent class inside parentheses.',
            explanation: 'class BoltBeast(Beast): inherits from Beast.',
          },
          findError: {
            prompt: 'Why does issubclass(AquaBeast, Beast) return False?',
            buggyCode: 'class Beast:\n    pass\nclass AquaBeast:\n    pass',
            options: ['AquaBeast forgot (Beast) in its class header', 'pass cannot be used twice', 'Beast needs __init__'],
            correctIndex: 0,
            explanation: 'Write class AquaBeast(Beast): to inherit from Beast.',
          },
          miniCoding: {
            prompt: 'Create class IceBeast(Beast) overriding attack() to return "Glacier Beam!".',
            starterCode: 'class Beast:\n    def attack(self):\n        return "Hit"\n\n# Define IceBeast(Beast) below\n\nprint(IceBeast().attack())\n',
            solutionCode: 'class Beast:\n    def attack(self):\n        return "Hit"\n\nclass IceBeast(Beast):\n    def attack(self):\n        return "Glacier Beam!"\n\nprint(IceBeast().attack())\n',
            expectedStdoutIncludes: ['Glacier Beam!'],
            hint: 'class IceBeast(Beast): with def attack(self): return "Glacier Beam!".',
          },
          knowledgeCheck: {
            question: 'What does overriding a method mean?',
            options: ['Giving a child class its own custom version of a parent method', 'Deleting the parent class', 'Looping forever'],
            correctIndex: 0,
            explanation: 'Method overriding customizes inherited behavior.',
          },
        },
      },
    },
    cpp: {
      starterCode:
        '#include <iostream>\n#include <string>\n\nclass Beast {\npublic:\n    virtual std::string attack() {\n        return "Basic Strike";\n    }\n};\n\nclass FireBeast : public Beast {\npublic:\n    // Override attack() to return "Inferno Strike!"\n};\n\nint main() {\n    FireBeast f;\n    Beast* ptr = &f;\n    std::cout << ptr->attack() << std::endl;\n    return 0;\n}\n',
      solutionCode:
        '#include <iostream>\n#include <string>\n\nclass Beast {\npublic:\n    virtual std::string attack() {\n        return "Basic Strike";\n    }\n};\n\nclass FireBeast : public Beast {\npublic:\n    std::string attack() override {\n        return "Inferno Strike!";\n    }\n};\n\nint main() {\n    FireBeast f;\n    Beast* ptr = &f;\n    std::cout << ptr->attack() << std::endl;\n    return 0;\n}\n',
      expectedStdoutIncludes: ['Inferno Strike!'],
      targetConceptPattern: 'override',
      targetConceptName: 'virtual dispatch and override',
      efficiencyTip: 'Mark the base method virtual and the child method override for true runtime polymorphism.',
      fieldGuide: {
        conceptTitle: 'Inheritance & Polymorphism in C++',
        conceptTag: 'Level 12 · C++ virtual & override',
        summary:
          'C++ achieves runtime polymorphism when a base method is marked virtual and a subclass replaces it with override.',
        analogy:
          'A Beast* pointer can point to any elemental beast—and virtual ensures the beast still uses its true elemental attack!',
        demoType: 'oop',
        syntaxTitle: 'std::string attack() override { return "Inferno Strike!"; }',
        exampleCode: 'class FireBeast : public Beast { ... };',
        lineByLine: [
          { code: ': public Beast', explanation: 'Publicly inherits members of Beast.' },
          { code: 'virtual ... override', explanation: 'Enables dynamic dispatch through base pointers/references.' },
        ],
        knowledgeCheck: {
          question: 'Which keyword in a C++ base class enables polymorphic overriding?',
          options: ['virtual', 'static', 'const'],
          correctIndex: 0,
          explanation: 'Marking a base method virtual enables runtime polymorphism via derived classes.',
        },
        introduction: {
          whatIsIt:
            'C++ inheritance uses : public BaseClass, and virtual + override allow base pointers/references (Beast*) to invoke the child class’s specialized method.',
          whyUseIt:
            'Without virtual, calling ptr->attack() on a Beast* would statically run Beast::attack() even when pointing at a FireBeast!',
          whenUseful:
            'Handling mixed collections of monsters, weapons, or UI widgets uniformly through a base class.',
          analogy:
            'virtual puts a smart speaker on Beast so every subclass answers with its own voice!',
        },
        detailedExplanation: {
          steps: [
            '1. Inherit with class FireBeast : public Beast { ... };.',
            '2. Put virtual on the base class method so C++ resolves the real object type at runtime.',
            '3. Put override at the end of the child method signature so the compiler verifies you matched the base signature!',
          ],
          keyTerms: [
            { term: ': public Base', definition: 'Establishes public inheritance in C++.' },
            { term: 'virtual', definition: 'Allows derived classes to replace a method dynamically.' },
            { term: 'override', definition: 'Compiler-checked marker confirming a method overrides a virtual base method.' },
          ],
          underTheHood:
            'Classes with virtual methods use a tiny vtable (virtual function pointer table) to jump straight to the right subclass method in O(1)!',
          commonMistakes: [
            'Forgetting virtual on the base method—then Beast* ptr = &f; prints "Basic Strike" instead of "Inferno Strike!".',
            'Forgetting : public before the parent class name.',
          ],
        },
        syntaxGuide: {
          syntaxPattern: 'class Base { public: virtual int dmg() { return 10; } };\nclass Fire : public Base { public: int dmg() override { return 30; } };',
          symbolBreakdown: [
            { symbol: ': public Base', meaning: 'Inherits public members publicly.' },
            { symbol: 'override', meaning: 'Placed after () before {.' },
          ],
          pythonVsCppDiff: [
            'All Python methods are automatically virtual; C++ requires explicit virtual for performance control.',
          ],
          commonSyntaxErrors: [
            'error: only virtual member functions can be marked "override" -> Add virtual in the base class.',
          ],
        },
        workedExamples: [
          {
            tier: 'Beginner',
            title: 'Inheriting a Base Method',
            code: '#include <iostream>\n#include <string>\nclass Beast { public: std::string ready() { return "Ready!"; } };\nclass FireBeast : public Beast {};\nint main() { FireBeast f; std::cout << f.ready() << std::endl; return 0; }',
            lineByLine: [
              { code: 'FireBeast f;', explanation: 'Inherits ready() directly.' },
            ],
            expectedOutput: 'Ready!',
            howOutputIsProduced: 'Prints Ready!.',
          },
          {
            tier: 'Intermediate',
            title: 'Base Pointer Calling Derived Method',
            code: '#include <iostream>\nclass Card { public: virtual int power() { return 10; } };\nclass CritCard : public Card { public: int power() override { return 50; } };\nint main() { CritCard c; Card* p = &c; std::cout << p->power() << std::endl; return 0; }',
            lineByLine: [
              { code: 'p->power()', explanation: 'Dispatches to CritCard::power() because of virtual!' },
            ],
            expectedOutput: '50',
            howOutputIsProduced: 'Prints 50.',
          },
          {
            tier: 'Battle Practical',
            title: 'Inferno Strike Polymorphism',
            code: '#include <iostream>\n#include <string>\nclass Beast { public: virtual std::string attack() { return "Basic"; } };\nclass FireBeast : public Beast { public: std::string attack() override { return "Inferno Strike!"; } };\nint main() { FireBeast f; Beast* ptr = &f; std::cout << ptr->attack() << std::endl; return 0; }',
            lineByLine: [
              { code: 'std::string attack() override', explanation: 'Overrides virtual base attack().' },
            ],
            expectedOutput: 'Inferno Strike!',
            howOutputIsProduced: 'Prints Inferno Strike!.',
          },
        ],
        practice: {
          predictOutput: {
            prompt: 'What does ptr->hit() print when virtual is OMITTED?',
            code: 'class A { public: int hit() { return 5; } };\nclass B : public A { public: int hit() { return 20; } };\nB b; A* ptr = &b;\nstd::cout << ptr->hit();',
            options: ['5 (static binding without virtual)', '20', '0'],
            correctIndex: 0,
            explanation: 'Without virtual, C++ calls A::hit() based on the pointer type A*!',
          },
          fillBlank: {
            prompt: 'Mark the derived method so the compiler checks it overrides a base virtual method.',
            templateBefore: 'std::string attack() ',
            templateAfter: ' { return "Wave!"; }',
            acceptedAnswers: ['override'],
            hint: '8-letter C++11 keyword.',
            explanation: 'override validates that a matching virtual base method exists.',
          },
          findError: {
            prompt: 'Why does override cause a compiler error here?',
            buggyCode: 'class A { public: void act() {} };\nclass B : public A { public: void act() override {} };',
            options: ['A::act() is missing the virtual keyword', 'override goes before void', 'B needs private:'],
            correctIndex: 0,
            explanation: 'Only virtual base methods can be overridden with override.',
          },
          miniCoding: {
            prompt: 'Override attack() in IceBeast to return "Glacier Beam!".',
            starterCode: '#include <iostream>\n#include <string>\n\nclass Beast {\npublic:\n    virtual std::string attack() { return "Hit"; }\n};\n\nclass IceBeast : public Beast {\npublic:\n    // Override attack()\n};\n\nint main() {\n    IceBeast b;\n    Beast* p = &b;\n    std::cout << p->attack() << std::endl;\n    return 0;\n}\n',
            solutionCode: '#include <iostream>\n#include <string>\n\nclass Beast {\npublic:\n    virtual std::string attack() { return "Hit"; }\n};\n\nclass IceBeast : public Beast {\npublic:\n    std::string attack() override { return "Glacier Beam!"; }\n};\n\nint main() {\n    IceBeast b;\n    Beast* p = &b;\n    std::cout << p->attack() << std::endl;\n    return 0;\n}\n',
            expectedStdoutIncludes: ['Glacier Beam!'],
            hint: 'std::string attack() override { return "Glacier Beam!"; }',
          },
          knowledgeCheck: {
            question: 'Which keyword in a C++ base class enables polymorphic overriding?',
            options: ['virtual', 'static', 'const'],
            correctIndex: 0,
            explanation: 'Marking a base method virtual enables dynamic dispatch.',
          },
        },
      },
    },
  },

  // =========================================================
  // LEVEL 13 — OOP: COMPOSITION (WORLD 2 FINALE)
  // =========================================================
  {
    id: 'w2_composition',
    worldId: 2,
    regionOrder: 13,
    conceptId: 'oop_composition',
    requiredConcepts: ['oop_classes', 'oop_constructors', 'oop_encapsulation', 'oop_inheritance', 'oop_composition'],
    regionName: 'Crown Spire',
    mapCoords: { x: 63, y: 14 },
    encounterType: 'boss',
    enemyName: 'Boss Archon Mechanis',
    enemyCreatureId: 'aetheris',
    enemyLevel: 13,
    enemyMaxHp: 250,
    enemyAttack: 32,
    enemyIntent: 'Clockwork Judgment (32 dmg)',
    cardUsedId: 'card_golem_core',
    objectiveTitle: 'Composition — Equip a Core to a Golem',
    objectiveDescription:
      'Compose a Golem object that holds a Core(85) object inside it, and print golem.total_power() -> 85!',
    rewardXp: 250,
    rewardCoins: 140,
    unlockCreatureId: 'aetheris',
    unlockAchievementId: 'ach_oop_architect',
    python: {
      starterCode:
        'class Core:\n    def __init__(self, power):\n        self.power = power\n\nclass Golem:\n    def __init__(self, core):\n        self.core = core\n\n    def total_power(self):\n        # Return the power stored inside self.core\n        return 0\n\ng = Golem(Core(85))\nprint(g.total_power())\n',
      solutionCode:
        'class Core:\n    def __init__(self, power):\n        self.power = power\n\nclass Golem:\n    def __init__(self, core):\n        self.core = core\n\n    def total_power(self):\n        return self.core.power\n\ng = Golem(Core(85))\nprint(g.total_power())\n',
      harnessCode: `
if Golem(Core(120)).total_power() != 120:
    print("__CQ_HARNESS__:FAIL:total_power() should return self.core.power.")
else:
    print("__CQ_HARNESS__:PASS")
`,
      expectedStdoutIncludes: ['85'],
      targetConceptPattern: 'self\\.core\\.power',
      targetConceptName: 'object composition',
      efficiencyTip: 'Access the nested Core object’s attribute via return self.core.power.',
      fieldGuide: {
        conceptTitle: 'Composition & OOP Architecture',
        conceptTag: 'Level 13 · Composition',
        summary:
          'Composition builds rich objects by assembling smaller objects inside them ("a Golem HAS-A Core") instead of stuffing everything into one rigid inheritance tree.',
        analogy:
          'Like snapping a glowing power crystal into a clockwork Golem: swap the Core object anytime, and the Golem simply reads self.core.power!',
        demoType: 'oop',
        syntaxTitle: 'self.core = core\nreturn self.core.power',
        exampleCode: 'class Team:\n    def __init__(self, leader):\n        self.leader = leader',
        lineByLine: [
          { code: 'Golem(Core(85))', explanation: 'Passes a Core instance right into Golem.' },
          { code: 'self.core.power', explanation: 'Chained dot access reads power inside self.core.' },
        ],
        knowledgeCheck: {
          question: 'What phrase best describes Composition?',
          options: ['"Has-a" relationship between objects', '"Never uses classes"', '"Duplicates all code"'],
          correctIndex: 0,
          explanation: 'Composition models "has-a" relationships (a Golem HAS-A Core).',
        },
        introduction: {
          whatIsIt:
            'Composition means one class stores instances of other classes as attributes and delegates work to them.',
          whyUseIt:
            'Software architects say "prefer composition over inheritance" because swappable parts stay tiny, clean, and easy to upgrade without breaking unrelated code.',
          whenUseful:
            'Equipping weapons, armor, engines, inventories, or AI modules onto characters.',
          analogy:
            'A Dragon doesn’t inherit from "Fireball"—a Dragon HAS-A SpellBook and HAS-A ArmorSet!',
        },
        detailedExplanation: {
          steps: [
            '1. Build small, focused component classes (like Core, Shield, or Weapon).',
            '2. Accept component objects in your main class’s constructor: def __init__(self, core): self.core = core.',
            '3. Chain dots to reach inside: self.core.power or self.core.boost().',
          ],
          keyTerms: [
            { term: 'Composition ("Has-A")', definition: 'Building complex objects out of smaller component objects.' },
            { term: 'Delegation', definition: 'Asking an inner component object to do part of the work.' },
          ],
          underTheHood:
            'self.core stores a reference to the Core object, so chaining self.core.power hops from Golem to Core in two fast attribute lookups.',
          commonMistakes: [
            'Forgetting the extra dot hop (writing self.power instead of self.core.power).',
          ],
        },
        syntaxGuide: {
          syntaxPattern: 'class Golem:\n    def __init__(self, core):\n        self.core = core\n    def total_power(self):\n        return self.core.power',
          symbolBreakdown: [
            { symbol: 'a.b.c', meaning: 'Follows object a -> member object b -> field c.' },
          ],
          pythonVsCppDiff: [
            'Both Python and C++ use chained dot access (self.core.power vs core.power) for composed objects.',
          ],
          commonSyntaxErrors: [
            'AttributeError: "Golem" object has no attribute "power" -> Read self.core.power.',
          ],
        },
        workedExamples: [
          {
            tier: 'Beginner',
            title: 'Trainer With a Companion',
            code: 'class Pet:\n    def __init__(self, name): self.name = name\nclass Trainer:\n    def __init__(self, pet): self.pet = pet\n\nt = Trainer(Pet("Pyrokit"))\nprint(t.pet.name)',
            lineByLine: [
              { code: 't.pet.name', explanation: 'Accesses the Pet’s name through Trainer.' },
            ],
            expectedOutput: 'Pyrokit',
            howOutputIsProduced: 'Prints Pyrokit.',
          },
          {
            tier: 'Intermediate',
            title: 'Combining Multiple Composed Parts',
            code: 'class Blade: atk = 35\nclass Gem: bonus = 15\nclass Knight:\n    def __init__(self, w, g): self.w = w; self.g = g\n    def strike(self): return self.w.atk + self.g.bonus\n\nprint(Knight(Blade(), Gem()).strike())',
            lineByLine: [
              { code: 'self.w.atk + self.g.bonus', explanation: 'Combines stats from two composed objects.' },
            ],
            expectedOutput: '50',
            howOutputIsProduced: '35 + 15 = 50.',
          },
          {
            tier: 'Battle Practical',
            title: 'Golem Core Power Delegation',
            code: 'class Core:\n    def __init__(self, power): self.power = power\nclass Golem:\n    def __init__(self, core): self.core = core\n    def total_power(self): return self.core.power\n\nprint(Golem(Core(85)).total_power())',
            lineByLine: [
              { code: 'return self.core.power', explanation: 'Reads 85 from Core.' },
            ],
            expectedOutput: '85',
            howOutputIsProduced: 'Outputs 85.',
          },
        ],
        practice: {
          predictOutput: {
            prompt: 'What does this code print?',
            code: 'class Battery:\n    def __init__(self, lvl): self.lvl = lvl\nclass Bot:\n    def __init__(self, b): self.b = b\nprint(Bot(Battery(99)).b.lvl)',
            options: ['99', 'Battery', 'Error'],
            correctIndex: 0,
            explanation: 'Chaining .b.lvl reads 99 from the Battery inside Bot.',
          },
          fillBlank: {
            prompt: 'Return the composed weapon’s dmg attribute inside Mech.attack().',
            templateBefore: 'def attack(self):\n    return self.',
            templateAfter: '',
            acceptedAnswers: ['weapon.dmg'],
            hint: 'Access self.weapon, then .dmg.',
            explanation: 'self.weapon.dmg delegates to the composed Weapon.',
          },
          findError: {
            prompt: 'Why does g.total() crash with AttributeError?',
            buggyCode: 'class Core: power = 50\nclass Golem:\n    def __init__(self, core): self.core = core\n    def total(self): return self.power\nprint(Golem(Core()).total())',
            options: ['Golem stores Core in self.core, so it must return self.core.power', 'Core needs parentheses in class Core', 'power must be a string'],
            correctIndex: 0,
            explanation: 'power lives inside self.core, not directly on Golem.',
          },
          miniCoding: {
            prompt: 'Make Armor(40) + Hero(Armor(40)) return 40 from hero.defense().',
            starterCode: 'class Armor:\n    def __init__(self, pts):\n        self.pts = pts\nclass Hero:\n    def __init__(self, armor):\n        self.armor = armor\n    def defense(self):\n        return 0\n\nprint(Hero(Armor(40)).defense())\n',
            solutionCode: 'class Armor:\n    def __init__(self, pts):\n        self.pts = pts\nclass Hero:\n    def __init__(self, armor):\n        self.armor = armor\n    def defense(self):\n        return self.armor.pts\n\nprint(Hero(Armor(40)).defense())\n',
            expectedStdoutIncludes: ['40'],
            hint: 'Return self.armor.pts inside defense().',
          },
          knowledgeCheck: {
            question: 'What phrase best describes Composition?',
            options: ['"Has-a" relationship between objects', '"Never uses classes"', '"Duplicates all code"'],
            correctIndex: 0,
            explanation: 'Composition models "has-a" relationships.',
          },
        },
      },
    },
    cpp: {
      starterCode:
        '#include <iostream>\n\nclass Core {\npublic:\n    int power;\n    Core(int p) : power(p) {}\n};\n\nclass Golem {\npublic:\n    Core core;\n    Golem(Core c) : core(c) {}\n    int totalPower() {\n        // Return core.power\n        return 0;\n    }\n};\n\nint main() {\n    Golem g(Core(85));\n    std::cout << g.totalPower() << std::endl;\n    return 0;\n}\n',
      solutionCode:
        '#include <iostream>\n\nclass Core {\npublic:\n    int power;\n    Core(int p) : power(p) {}\n};\n\nclass Golem {\npublic:\n    Core core;\n    Golem(Core c) : core(c) {}\n    int totalPower() {\n        return core.power;\n    }\n};\n\nint main() {\n    Golem g(Core(85));\n    std::cout << g.totalPower() << std::endl;\n    return 0;\n}\n',
      expectedStdoutIncludes: ['85'],
      targetConceptPattern: 'core\\.power',
      targetConceptName: 'C++ object composition',
      efficiencyTip: 'Return core.power from totalPower().',
      fieldGuide: {
        conceptTitle: 'Composition in C++',
        conceptTag: 'Level 13 · C++ Composition',
        summary:
          'In C++, classes hold instances of other classes as member fields—letting you assemble complex entities out of modular building blocks.',
        analogy:
          'Golem has a Core member right inside it, letting you swap or upgrade cores effortlessly.',
        demoType: 'oop',
        syntaxTitle: 'Core core;\nint totalPower() { return core.power; }',
        exampleCode: 'Golem g(Core(85));',
        lineByLine: [
          { code: 'Core core;', explanation: 'Embeds a Core object directly inside Golem.' },
          { code: 'return core.power;', explanation: 'Reads power from the composed Core.' },
        ],
        knowledgeCheck: {
          question: 'Why prefer composition for equipping modular parts like cores or weapons?',
          options: ['Parts stay modular, decoupled, and easy to swap or test', 'It avoids variables', 'It removes main()'],
          correctIndex: 0,
          explanation: 'Composition keeps subsystems decoupled and reusable.',
        },
        introduction: {
          whatIsIt:
            'C++ composition embeds an object of one class directly as a member inside another class.',
          whyUseIt:
            'Embedding objects directly gives crystal-clear ownership, cache-friendly memory layout, and clean modularity.',
          whenUseful:
            'Building composite characters, engines, decks, or game levels.',
          analogy:
            'Think of snapping Lego modules together: Golem snaps Core right into its chest slot.',
        },
        detailedExplanation: {
          steps: [
            '1. Define the component class (Core) BEFORE the enclosing class (Golem) so the compiler knows its size.',
            '2. Declare Core core; inside Golem and initialize it in Golem’s initializer list: Golem(Core c) : core(c) {}.',
            '3. Read fields via core.power inside Golem’s methods.',
          ],
          keyTerms: [
            { term: 'Member Object', definition: 'An instance of one class stored as a field inside another class.' },
            { term: 'Delegation', definition: 'Forwarding a method call to a member object.' },
          ],
          underTheHood:
            'C++ stores Core’s bytes directly inside Golem’s memory footprint—zero extra heap allocations needed!',
          commonMistakes: [
            'Defining Golem before Core—C++ reads top-to-bottom so Core must appear first!',
          ],
        },
        syntaxGuide: {
          syntaxPattern: 'class Core { public: int p; Core(int x) : p(x) {} };\nclass Golem { public: Core core; Golem(Core c) : core(c) {} };',
          symbolBreakdown: [
            { symbol: ': core(c)', meaning: 'Initializes member object core in the initializer list.' },
          ],
          pythonVsCppDiff: [
            'C++ requires the component class to be declared above the enclosing class and initialized in the initializer list if it has no default constructor.',
          ],
          commonSyntaxErrors: [
            'error: constructor for "Golem" must explicitly initialize member "core" -> Add : core(c).',
          ],
        },
        workedExamples: [
          {
            tier: 'Beginner',
            title: 'Simple Composed Pet Name',
            code: '#include <iostream>\n#include <string>\nclass Pet { public: std::string name; Pet(std::string n) : name(n) {} };\nclass Trainer { public: Pet pet; Trainer(Pet p) : pet(p) {} };\nint main() { Trainer t(Pet("Pyrokit")); std::cout << t.pet.name << std::endl; return 0; }',
            lineByLine: [
              { code: 't.pet.name', explanation: 'Reads name on composed Pet.' },
            ],
            expectedOutput: 'Pyrokit',
            howOutputIsProduced: 'Prints Pyrokit.',
          },
          {
            tier: 'Intermediate',
            title: 'Summing Two Composed Parts',
            code: '#include <iostream>\nclass Blade { public: int atk = 35; };\nclass Gem { public: int bonus = 15; };\nclass Knight { public: Blade w; Gem g; int strike() { return w.atk + g.bonus; } };\nint main() { Knight k; std::cout << k.strike() << std::endl; return 0; }',
            lineByLine: [
              { code: 'w.atk + g.bonus', explanation: 'Adds 35 + 15 = 50.' },
            ],
            expectedOutput: '50',
            howOutputIsProduced: 'Prints 50.',
          },
          {
            tier: 'Battle Practical',
            title: 'Golem Core Burst',
            code: '#include <iostream>\nclass Core { public: int power; Core(int p) : power(p) {} };\nclass Golem { public: Core core; Golem(Core c) : core(c) {} int totalPower() { return core.power; } };\nint main() { Golem g(Core(85)); std::cout << g.totalPower() << std::endl; return 0; }',
            lineByLine: [
              { code: 'return core.power;', explanation: 'Delegates to composed Core.' },
            ],
            expectedOutput: '85',
            howOutputIsProduced: 'Prints 85.',
          },
        ],
        practice: {
          predictOutput: {
            prompt: 'What does this C++ snippet print?',
            code: '#include <iostream>\nclass Cell { public: int v = 99; };\nclass Bot { public: Cell c; };\nint main() { Bot b; std::cout << b.c.v << std::endl; return 0; }',
            options: ['99', '0', 'Compile error'],
            correctIndex: 0,
            explanation: 'b.c accesses the composed Cell, and .v reads 99.',
          },
          fillBlank: {
            prompt: 'Initialize the member object armor using the constructor parameter a.',
            templateBefore: 'Hero(Armor a) : ',
            templateAfter: ' {}',
            acceptedAnswers: ['armor(a)'],
            hint: 'Initializer list syntax member(arg).',
            explanation: ': armor(a) initializes the composed Armor member.',
          },
          findError: {
            prompt: 'Why will this fail to compile?',
            buggyCode: 'class Hero { public: Core c; };\nclass Core { public: int p = 10; };',
            options: ['Core must be defined ABOVE Hero', 'p cannot be 10', 'Hero needs private:'],
            correctIndex: 0,
            explanation: 'C++ requires Core to be declared before Hero uses it as a member.',
          },
          miniCoding: {
            prompt: 'Return armor.pts from Hero::defense() so Hero(Armor(40)).defense() prints 40.',
            starterCode: '#include <iostream>\nclass Armor { public: int pts; Armor(int p) : pts(p) {} };\nclass Hero {\npublic:\n    Armor armor;\n    Hero(Armor a) : armor(a) {}\n    int defense() { return 0; }\n};\nint main() {\n    Hero h(Armor(40));\n    std::cout << h.defense() << std::endl;\n    return 0;\n}\n',
            solutionCode: '#include <iostream>\nclass Armor { public: int pts; Armor(int p) : pts(p) {} };\nclass Hero {\npublic:\n    Armor armor;\n    Hero(Armor a) : armor(a) {}\n    int defense() { return armor.pts; }\n};\nint main() {\n    Hero h(Armor(40));\n    std::cout << h.defense() << std::endl;\n    return 0;\n}\n',
            expectedStdoutIncludes: ['40'],
            hint: 'Change return 0; to return armor.pts;.',
          },
          knowledgeCheck: {
            question: 'Why prefer composition for equipping modular parts like cores or weapons?',
            options: ['Parts stay modular, decoupled, and easy to swap or test', 'It avoids variables', 'It removes main()'],
            correctIndex: 0,
            explanation: 'Composition keeps subsystems decoupled and reusable.',
          },
        },
      },
    },
  },
];
