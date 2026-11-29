import type { BattleChallenge } from '../types/game';

export const WORLD1_CHALLENGES: BattleChallenge[] = [
  // =========================================================
  // LEVEL 1 — OUTPUT & FIRST PROGRAM
  // =========================================================
  {
    id: 'w1_output',
    worldId: 1,
    regionOrder: 1,
    conceptId: 'output',
    requiredConcepts: ['output'],
    regionName: 'Whispering Glade',
    mapCoords: { x: 11, y: 74 },
    encounterType: 'wild',
    enemyName: 'Wild Sproutling',
    enemyCreatureId: 'sproutling',
    enemyLevel: 1,
    enemyMaxHp: 70,
    enemyAttack: 12,
    enemyIntent: 'Leaf Tickle (12 dmg)',
    cardUsedId: 'card_ember_strike',
    objectiveTitle: 'Awaken Your Creature with Output',
    objectiveDescription:
      'Print the battle cry "Strike!" so your companion hears your voice and attacks!',
    rewardXp: 50,
    rewardCoins: 25,
    unlockAchievementId: 'ach_first_battle',
    python: {
      starterCode: '# Use print() to shout "Strike!" across the glade\nprint("...")\n',
      solutionCode: 'print("Strike!")\n',
      expectedStdoutIncludes: ['Strike!'],
      targetConceptPattern: 'print\\s*\\(\\s*["\']Strike!["\']\\s*\\)',
      targetConceptName: 'print() output statement',
      efficiencyTip: 'Call print("Strike!") directly with matching quotation marks and parentheses.',
      fieldGuide: {
        conceptTitle: 'Output & Your First Program',
        conceptTag: 'Level 1 · Output',
        summary:
          'Output is how a program displays messages on the screen. In Python, the print() command sends text straight to your creature.',
        analogy:
          'Think of print() like a magic megaphone: whatever words you put inside quotation marks are shouted across the arena.',
        demoType: 'print',
        syntaxTitle: 'print("Your message")',
        exampleCode: 'print("Ready for adventure!")',
        lineByLine: [
          { code: 'print', explanation: 'Built-in Python command that displays output.' },
          { code: '("...")', explanation: 'Parentheses hold the text wrapped in quotation marks.' },
        ],
        knowledgeCheck: {
          question: 'Which line correctly prints "Go!" in Python?',
          options: ['print("Go!")', 'echo Go!', 'print(Go!)'],
          correctIndex: 0,
          explanation: 'Plain words (strings) must always be wrapped inside quotes like "Go!".',
        },
        introduction: {
          whatIsIt:
            'Output means making your computer display words, numbers, or battle commands on the screen so a human (or your companion creature!) can read them.',
          whyUseIt:
            'Without output, a program runs silently in the dark. Programmers use output to show results, display game dialogue, check calculations, and spot mistakes.',
          whenUseful:
            'Any time your program needs to announce something—like printing a greeting, a battle cry, a score, or a debug message—you use an output statement.',
          analogy:
            'Imagine writing a spell note and slipping it through a crystal megaphone: the megaphone only shouts out whatever message you write inside the quotes.',
        },
        detailedExplanation: {
          steps: [
            '1. Every program reads your instructions from top to bottom, one line at a time.',
            '2. When Python sees the word print, it knows you want to show something in the console output window.',
            '3. Parentheses ( and ) wrap around what you want to print, like open hands holding the message.',
            '4. Quotation marks ("..." or \'...\') tell Python "treat these exact letters as text, not as a command."',
            '5. After printing, Python automatically moves to a brand-new line so the next print() starts cleanly underneath.',
          ],
          keyTerms: [
            { term: 'Console / Output', definition: 'The text window where your program displays its printed messages.' },
            { term: 'String', definition: 'A sequence of characters (words, letters, punctuation) wrapped inside quotation marks.' },
            { term: 'Syntax', definition: 'The exact spelling, symbols, and punctuation rules a programming language expects.' },
          ],
          underTheHood:
            'When you run print("Strike!"), Python turns the characters inside quotes into text data and hands it to the standard output stream (stdout), which draws each letter on screen.',
          commonMistakes: [
            'Forgetting quotes around text: print(Strike!) makes Python think Strike is a missing command instead of a word.',
            'Capitalizing Print("Hi"): Python is case-sensitive, so print must be completely lowercase.',
            'Mismatched quotes like print("Hi\'): opening and closing quotes must match.',
          ],
        },
        syntaxGuide: {
          syntaxPattern: 'print("Message here")',
          symbolBreakdown: [
            { symbol: 'print', meaning: 'Built-in function name (always lowercase).' },
            { symbol: '( )', meaning: 'Parentheses that contain the value you want to display.' },
            { symbol: '" "', meaning: 'Quotation marks that mark literal text (a string).' },
          ],
          pythonVsCppDiff: [
            'Python only needs one short line: print("Hi") — no extra setup headers or main() wrapper.',
            'C++ requires #include <iostream>, int main(), std::cout << ..., and a semicolon ; at the end.',
            'Python print() adds a newline automatically; in C++ you add << std::endl or "\\n".',
          ],
          commonSyntaxErrors: [
            'SyntaxError: unterminated string literal -> You opened " but forgot the closing ".',
            'NameError: name \'Strike\' is not defined -> You forgot quotes around Strike.',
          ],
        },
        workedExamples: [
          {
            tier: 'Beginner',
            title: 'Printing a Single Greeting',
            code: 'print("Hello, CodeQuest!")',
            lineByLine: [
              { code: 'print("Hello, CodeQuest!")', explanation: 'Sends the exact text Hello, CodeQuest! to the output console.' },
            ],
            expectedOutput: 'Hello, CodeQuest!',
            howOutputIsProduced:
              'Python evaluates the string inside quotes and outputs every character except the outer quotes themselves.',
          },
          {
            tier: 'Intermediate',
            title: 'Printing Multiple Lines in Sequence',
            code: 'print("Trainer Aria enters!")\nprint("Pyrokit leaps forward!")\nprint(100)',
            lineByLine: [
              { code: 'print("Trainer Aria enters!")', explanation: 'Prints the first line and moves the cursor down.' },
              { code: 'print("Pyrokit leaps forward!")', explanation: 'Prints the second line underneath.' },
              { code: 'print(100)', explanation: 'Numbers do not need quotes when printed directly.' },
            ],
            expectedOutput: 'Trainer Aria enters!\nPyrokit leaps forward!\n100',
            howOutputIsProduced:
              'Python executes top to bottom, printing each call on its own line because print() ends with a newline by default.',
          },
          {
            tier: 'Battle Practical',
            title: 'Announcing a Companion Battle Cry',
            code: 'print("Sproutling spotted!")\nprint("Strike!")',
            lineByLine: [
              { code: 'print("Sproutling spotted!")', explanation: 'Logs the wild encounter message.' },
              { code: 'print("Strike!")', explanation: 'Sends the exact battle command needed to trigger an attack.' },
            ],
            expectedOutput: 'Sproutling spotted!\nStrike!',
            howOutputIsProduced:
              'Line 1 prints first, then Line 2 prints "Strike!" on the second line so the battle engine detects your command.',
          },
        ],
        practice: {
          predictOutput: {
            prompt: 'What exact text will this Python program display?',
            code: 'print("Ready")\nprint("Set")\nprint("Battle!")',
            options: ['Ready\nSet\nBattle!', 'ReadySetBattle!', '"Ready" "Set" "Battle!"'],
            correctIndex: 0,
            explanation: 'Each print() statement outputs its text without quotes and moves to a new line.',
          },
          fillBlank: {
            prompt: 'Complete the line so Python prints "Roar!" to the screen.',
            templateBefore: '',
            templateAfter: '("Roar!")',
            acceptedAnswers: ['print'],
            hint: 'Use the 5-letter lowercase output command in Python.',
            explanation: 'print("Roar!") uses the lowercase built-in print function.',
          },
          findError: {
            prompt: 'Which line fixes the broken Python code below?\nPrint("Shield up!")',
            buggyCode: 'Print("Shield up!")',
            options: ['print("Shield up!")', 'print(Shield up!)', 'PRINT("Shield up!")'],
            correctIndex: 0,
            explanation: 'Python commands are case-sensitive: Print with a capital P causes a NameError.',
          },
          miniCoding: {
            prompt: 'Write a 1-line Python program that prints "Charge!" to the console.',
            starterCode: '# Print Charge! below\n',
            solutionCode: 'print("Charge!")\n',
            expectedStdoutIncludes: ['Charge!'],
            hint: 'Type print("Charge!") using double quotes and parentheses.',
          },
          knowledgeCheck: {
            question: 'Which line correctly prints "Go!" in Python?',
            options: ['print("Go!")', 'echo Go!', 'print(Go!)'],
            correctIndex: 0,
            explanation: 'Plain text must be wrapped inside quotation marks like "Go!".',
          },
        },
      },
    },
    cpp: {
      starterCode:
        '#include <iostream>\n\nint main() {\n    // Send "Strike!" to std::cout\n    std::cout << "..." << std::endl;\n    return 0;\n}\n',
      solutionCode:
        '#include <iostream>\n\nint main() {\n    std::cout << "Strike!" << std::endl;\n    return 0;\n}\n',
      expectedStdoutIncludes: ['Strike!'],
      targetConceptPattern: 'std::cout\\s*<<\\s*"Strike!"',
      targetConceptName: 'std::cout output stream',
      efficiencyTip: 'Send "Strike!" to std::cout and end the line with a semicolon ;.',
      fieldGuide: {
        conceptTitle: 'Output & First C++ Program',
        conceptTag: 'Level 1 · std::cout',
        summary:
          'In C++, execution begins inside int main() and text flows to the screen through std::cout using << arrows.',
        analogy:
          'Imagine std::cout as a magical river flowing to the screen—you push words into the stream using << arrows.',
        demoType: 'print',
        syntaxTitle: 'std::cout << "Your message" << std::endl;',
        exampleCode: '#include <iostream>\nint main() {\n    std::cout << "Ready!" << std::endl;\n    return 0;\n}',
        lineByLine: [
          { code: '#include <iostream>', explanation: 'Loads C++ input/output tools.' },
          { code: 'int main()', explanation: 'Entry point where every C++ program begins.' },
          { code: 'std::cout << ...;', explanation: 'Pushes text into the output stream; ends with ;.' },
        ],
        knowledgeCheck: {
          question: 'What symbol ends almost every statement in C++?',
          options: ['A semicolon ;', 'A colon :', 'A hashtag #'],
          correctIndex: 0,
          explanation: 'C++ statements terminate with a semicolon (;).',
        },
        introduction: {
          whatIsIt:
            'Output in C++ is how your compiled program writes messages, stats, and battle logs to the console window using std::cout.',
          whyUseIt:
            'C++ runs directly at high speed without guessing what you meant, so you explicitly include the output library (<iostream>) and direct data toward std::cout.',
          whenUseful:
            'Every C++ game, console utility, or test needs std::cout to display results to the player or developer.',
          analogy:
            'Picture a stone aqueduct named std::cout leading straight to your monitor. The << arrows push buckets of text down the channel.',
        },
        detailedExplanation: {
          steps: [
            '1. #include <iostream> at the top imports C++’s Input/Output Stream library so std::cout exists.',
            '2. int main() { ... } is the starting gate—C++ always begins running the first line inside main().',
            '3. std::cout stands for "standard character output".',
            '4. The insertion operator << pushes values into std::cout from right to left into the stream.',
            '5. std::endl finishes the current line and flushes output; return 0; tells the system the program succeeded.',
          ],
          keyTerms: [
            { term: '#include <iostream>', definition: 'A preprocessor line that brings in std::cout and std::endl.' },
            { term: 'int main()', definition: 'The mandatory starting function of every C++ program.' },
            { term: 'Semicolon (;)', definition: 'Punctuation marking the end of a C++ statement.' },
          ],
          underTheHood:
            'Before your C++ code runs, the Clang compiler checks every brace, quote, and semicolon, translating your instructions into ultra-fast machine instructions.',
          commonMistakes: [
            'Forgetting the semicolon ; at the end of std::cout << "Hi"; causes a compiler error.',
            'Using single quotes around multi-letter words: "Strike!" must use double quotes (single quotes are only for 1 character like \'A\').',
            'Forgetting #include <iostream> makes std::cout unrecognized.',
          ],
        },
        syntaxGuide: {
          syntaxPattern: '#include <iostream>\nint main() {\n    std::cout << "Text" << std::endl;\n    return 0;\n}',
          symbolBreakdown: [
            { symbol: '<<', meaning: 'Stream insertion operator pushing text into std::cout.' },
            { symbol: 'std::endl', meaning: 'Ends the current line so the next output starts below.' },
            { symbol: ';', meaning: 'Ends the statement.' },
          ],
          pythonVsCppDiff: [
            'Python runs print("Hi") immediately with no imports; C++ needs #include <iostream> and int main().',
            'C++ requires semicolons ; and curly braces { }, while Python uses newlines and indentation.',
            'C++ strings use double quotes "...", whereas single quotes \'A\' mean a single character.',
          ],
          commonSyntaxErrors: [
            'error: expected ";" after expression -> Add a semicolon at the end of your line.',
            'error: use of undeclared identifier "cout" -> Write std::cout and #include <iostream>.',
          ],
        },
        workedExamples: [
          {
            tier: 'Beginner',
            title: 'First Hello Program in C++',
            code: '#include <iostream>\n\nint main() {\n    std::cout << "Hello, CodeQuest!" << std::endl;\n    return 0;\n}',
            lineByLine: [
              { code: '#include <iostream>', explanation: 'Enables std::cout and std::endl.' },
              { code: 'int main() {', explanation: 'Starts the main program block.' },
              { code: 'std::cout << "Hello, CodeQuest!" << std::endl;', explanation: 'Prints the greeting and ends the line.' },
              { code: 'return 0;', explanation: 'Signals clean completion.' },
            ],
            expectedOutput: 'Hello, CodeQuest!',
            howOutputIsProduced:
              'main() executes line by line, streaming "Hello, CodeQuest!" into std::cout followed by a newline.',
          },
          {
            tier: 'Intermediate',
            title: 'Chaining Multiple Pieces in One Stream',
            code: '#include <iostream>\n\nint main() {\n    std::cout << "Level " << 1 << " Ready!" << std::endl;\n    return 0;\n}',
            lineByLine: [
              { code: '"Level " << 1 << " Ready!"', explanation: 'Multiple << operators chain text and numbers together on one line.' },
            ],
            expectedOutput: 'Level 1 Ready!',
            howOutputIsProduced:
              'Each << appends its item left-to-right into the stream before std::endl moves to the next line.',
          },
          {
            tier: 'Battle Practical',
            title: 'Two-Line Battle Cry Output',
            code: '#include <iostream>\n\nint main() {\n    std::cout << "Sproutling appears!" << std::endl;\n    std::cout << "Strike!" << std::endl;\n    return 0;\n}',
            lineByLine: [
              { code: 'std::cout << "Sproutling appears!" << std::endl;', explanation: 'Prints the encounter announcement.' },
              { code: 'std::cout << "Strike!" << std::endl;', explanation: 'Prints the battle strike command on line 2.' },
            ],
            expectedOutput: 'Sproutling appears!\nStrike!',
            howOutputIsProduced:
              'Because the first line ends with std::endl, the second std::cout prints on a clean new line.',
          },
        ],
        practice: {
          predictOutput: {
            prompt: 'What does this C++ code print?',
            code: '#include <iostream>\nint main() {\n    std::cout << "A" << "B" << std::endl;\n    std::cout << "C" << std::endl;\n    return 0;\n}',
            options: ['AB\nC', 'A\nB\nC', 'ABC'],
            correctIndex: 0,
            explanation: '"A" and "B" have no std::endl between them, so they stay on the first line before "C" moves below.',
          },
          fillBlank: {
            prompt: 'Fill in the missing operator to push "Fire!" into std::cout.',
            templateBefore: 'std::cout ',
            templateAfter: ' "Fire!" << std::endl;',
            acceptedAnswers: ['<<'],
            hint: 'Two less-than arrows pointing toward std::cout.',
            explanation: '<< is the stream insertion operator in C++.',
          },
          findError: {
            prompt: 'Spot why this C++ line will fail to compile:',
            buggyCode: 'std::cout << "Shield!" << std::endl',
            options: ['Missing semicolon ; at the end', 'std::cout must be capitalized', 'Double quotes are illegal'],
            correctIndex: 0,
            explanation: 'Every C++ statement needs a trailing semicolon (;).',
          },
          miniCoding: {
            prompt: 'Edit the code inside main() to print "Charge!" using std::cout.',
            starterCode: '#include <iostream>\n\nint main() {\n    // Print Charge! below\n    return 0;\n}\n',
            solutionCode: '#include <iostream>\n\nint main() {\n    std::cout << "Charge!" << std::endl;\n    return 0;\n}\n',
            expectedStdoutIncludes: ['Charge!'],
            hint: 'Write std::cout << "Charge!" << std::endl; before return 0;.',
          },
          knowledgeCheck: {
            question: 'What symbol ends almost every statement in C++?',
            options: ['A semicolon ;', 'A colon :', 'A hashtag #'],
            correctIndex: 0,
            explanation: 'C++ statements terminate with a semicolon (;).',
          },
        },
      },
    },
  },

  // =========================================================
  // LEVEL 2 — VARIABLES & ASSIGNMENT
  // =========================================================
  {
    id: 'w1_variables',
    worldId: 1,
    regionOrder: 2,
    conceptId: 'variables',
    requiredConcepts: ['output', 'variables'],
    regionName: 'Rune Stone Clearing',
    mapCoords: { x: 17, y: 60 },
    encounterType: 'trainer',
    enemyName: 'Trainer Pip',
    enemyCreatureId: 'pebblor',
    enemyLevel: 2,
    enemyMaxHp: 85,
    enemyAttack: 14,
    enemyIntent: 'Shield Frequency: 75',
    cardUsedId: 'card_power_variable',
    objectiveTitle: 'Break the Frequency Shield (75)',
    objectiveDescription:
      'Trainer Pip raised a shield tuned to frequency 75! Store 75 in a variable named power and print it.',
    rewardXp: 65,
    rewardCoins: 35,
    python: {
      starterCode: '# Create a variable named power set to 75, then print(power)\npower = 0\nprint(power)\n',
      solutionCode: 'power = 75\nprint(power)\n',
      harnessCode: `
if "power" not in globals() or power != 75:
    print("__CQ_HARNESS__:FAIL:Make sure your variable is named power and equals 75.")
else:
    print("__CQ_HARNESS__:PASS")
`,
      expectedStdoutIncludes: ['75'],
      targetConceptPattern: 'power\\s*=\\s*75',
      targetConceptName: 'variable assignment',
      efficiencyTip: 'Assign power = 75 and pass power (without quotes!) to print(power).',
      fieldGuide: {
        conceptTitle: 'Variables & Memory Boxes',
        conceptTag: 'Level 2 · Variables',
        summary:
          'A variable is a named storage box in computer memory. You put a value inside with = and reuse that name anywhere later.',
        analogy:
          'Think of a variable like a labeled potion jar: the sticker on the glass says power, and inside sits 75.',
        demoType: 'variable',
        syntaxTitle: 'variable_name = value',
        exampleCode: 'power = 75\nprint(power)',
        lineByLine: [
          { code: 'power = 75', explanation: 'Creates a box labeled power and stores 75 inside.' },
          { code: 'print(power)', explanation: 'Looks inside power and prints 75 (no quotes around power!).' },
        ],
        knowledgeCheck: {
          question: 'Which line stores 75 in a variable named power?',
          options: ['power = 75', '75 = power', 'print(75)'],
          correctIndex: 0,
          explanation: 'The variable name always goes on the LEFT of =, and the value goes on the RIGHT.',
        },
        introduction: {
          whatIsIt:
            'A variable is a labeled container in your program’s memory that remembers a piece of information so you can read or update it later.',
          whyUseIt:
            'Games constantly track changing values—creature HP, gold coins, attack power, and player names. Without variables, you could never remember or update scores!',
          whenUseful:
            'Whenever a value needs a clear name, might change during a battle, or needs to be reused across multiple lines.',
          analogy:
            'Imagine a locker with a nametag "hp" taped on the door. When your creature takes damage, you open the "hp" locker and swap the card inside for a new number.',
        },
        detailedExplanation: {
          steps: [
            '1. Choose a clear, descriptive variable name using lowercase letters and underscores (like attack_power or shield_hp).',
            '2. Use a single equals sign (=) as the assignment arrow: name = value.',
            '3. Read right-to-left: Python computes whatever is on the right side of = and places that result into the name on the left.',
            '4. Later, write the variable name WITHOUT quotes (print(power)) to use the value stored inside.',
            '5. Reassigning (power = 90) overwrites the old value inside the jar with 90.',
          ],
          keyTerms: [
            { term: 'Assignment (=)', definition: 'Stores the value on the right inside the variable name on the left.' },
            { term: 'Identifier', definition: 'The name you choose for a variable (cannot start with a digit or contain spaces).' },
            { term: 'Reassignment', definition: 'Giving an existing variable a brand-new value.' },
          ],
          underTheHood:
            'In Python, a variable name is like a sticky-note tag attached to an object in memory. Assigning power = 75 creates the number 75 in memory and attaches the tag "power" to it.',
          commonMistakes: [
            'Putting quotes around the variable name: print("power") prints the literal word power instead of 75!',
            'Writing 75 = power: the variable name must ALWAYS be on the left side of =.',
            'Using spaces in names like my power = 75 (use underscores: my_power = 75).',
          ],
        },
        syntaxGuide: {
          syntaxPattern: 'variable_name = value\nprint(variable_name)',
          symbolBreakdown: [
            { symbol: 'variable_name', meaning: 'Starts with a letter or _; uses letters, digits, underscores.' },
            { symbol: '=', meaning: 'Assignment operator ("store the right value into the left name").' },
          ],
          pythonVsCppDiff: [
            'Python creates variables directly with power = 75 — Python figures out the type automatically.',
            'C++ requires declaring the data type first: int power = 75;',
          ],
          commonSyntaxErrors: [
            'SyntaxError: cannot assign to literal -> You wrote 75 = power instead of power = 75.',
            'NameError: name \'pwr\' is not defined -> Check spelling; variable names are case-sensitive.',
          ],
        },
        workedExamples: [
          {
            tier: 'Beginner',
            title: 'Storing and Printing a Stat',
            code: 'hp = 100\nprint(hp)',
            lineByLine: [
              { code: 'hp = 100', explanation: 'Stores 100 inside the variable named hp.' },
              { code: 'print(hp)', explanation: 'Reads hp and outputs 100.' },
            ],
            expectedOutput: '100',
            howOutputIsProduced: 'Python looks up the name hp, finds 100, and sends 100 to the screen.',
          },
          {
            tier: 'Intermediate',
            title: 'Updating (Reassigning) a Variable',
            code: 'coins = 50\nprint(coins)\ncoins = 85\nprint(coins)',
            lineByLine: [
              { code: 'coins = 50', explanation: 'Starts coins at 50.' },
              { code: 'print(coins)', explanation: 'Prints 50.' },
              { code: 'coins = 85', explanation: 'Replaces 50 with 85 inside coins.' },
              { code: 'print(coins)', explanation: 'Prints the updated value 85.' },
            ],
            expectedOutput: '50\n85',
            howOutputIsProduced: 'Line 2 prints 50 before line 3 updates coins to 85, so line 4 prints 85.',
          },
          {
            tier: 'Battle Practical',
            title: 'Passing a Variable Into a Shield Strike',
            code: 'creature = "Pyrokit"\npower = 75\nprint(creature)\nprint(power)',
            lineByLine: [
              { code: 'creature = "Pyrokit"', explanation: 'Stores the creature name.' },
              { code: 'power = 75', explanation: 'Stores the shield-breaking number 75.' },
              { code: 'print(creature)', explanation: 'Displays Pyrokit.' },
              { code: 'print(power)', explanation: 'Displays 75.' },
            ],
            expectedOutput: 'Pyrokit\n75',
            howOutputIsProduced: 'Both variables hold their assigned values and print on separate lines.',
          },
        ],
        practice: {
          predictOutput: {
            prompt: 'What does this Python snippet print?',
            code: 'shield = 30\nshield = 60\nprint("shield")\nprint(shield)',
            options: ['shield\n60', '30\n60', '60\n60'],
            correctIndex: 0,
            explanation: 'Quotes around "shield" print the literal word, while print(shield) prints the latest stored value 60.',
          },
          fillBlank: {
            prompt: 'Assign 40 to a variable named energy.',
            templateBefore: 'energy ',
            templateAfter: ' 40',
            acceptedAnswers: ['='],
            hint: 'Single equals sign assigns a value.',
            explanation: 'In Python, = assigns 40 into energy.',
          },
          findError: {
            prompt: 'Why does this code fail to print 120?',
            buggyCode: 'boss_hp = 120\nprint("boss_hp")',
            options: ['Quotes around "boss_hp" print the word instead of the variable', 'boss_hp cannot use an underscore', '120 is too big'],
            correctIndex: 0,
            explanation: 'Write print(boss_hp) without quotes to print the variable’s stored value.',
          },
          miniCoding: {
            prompt: 'Create a variable named speed equal to 90 and print it.',
            starterCode: '# Create speed = 90 and print(speed)\n',
            solutionCode: 'speed = 90\nprint(speed)\n',
            expectedStdoutIncludes: ['90'],
            harnessCode: 'if "speed" not in globals() or speed != 90:\n    print("__CQ_HARNESS__:FAIL:Create speed = 90")\nelse:\n    print("__CQ_HARNESS__:PASS")\n',
            hint: 'Write speed = 90 on line 1 and print(speed) on line 2.',
          },
          knowledgeCheck: {
            question: 'Which line stores 75 in a variable named power?',
            options: ['power = 75', '75 = power', 'print(75)'],
            correctIndex: 0,
            explanation: 'The variable name always goes on the LEFT of =, and the value goes on the RIGHT.',
          },
        },
      },
    },
    cpp: {
      starterCode:
        '#include <iostream>\n\nint main() {\n    // Declare an int variable named power equal to 75\n    int power = 0;\n    std::cout << power << std::endl;\n    return 0;\n}\n',
      solutionCode:
        '#include <iostream>\n\nint main() {\n    int power = 75;\n    std::cout << power << std::endl;\n    return 0;\n}\n',
      expectedStdoutIncludes: ['75'],
      targetConceptPattern: '\\bint\\s+power\\s*=\\s*75',
      targetConceptName: 'typed int variable declaration',
      efficiencyTip: 'Declare int power = 75; and print power via std::cout.',
      fieldGuide: {
        conceptTitle: 'Variables in C++',
        conceptTag: 'Level 2 · C++ Variables',
        summary:
          'In C++, every variable has a declared type (such as int for whole numbers) that locks in what kind of value the container holds.',
        analogy:
          'An int box in C++ is custom-molded for whole numbers—put int in front of the variable name the first time you create it.',
        demoType: 'variable',
        syntaxTitle: 'int power = 75;',
        exampleCode: 'int power = 75;\nstd::cout << power << std::endl;',
        lineByLine: [
          { code: 'int', explanation: 'Declares that power stores a whole number (integer).' },
          { code: 'power = 75;', explanation: 'Names the variable power and stores 75 inside.' },
          { code: 'std::cout << power << std::endl;', explanation: 'Prints 75.' },
        ],
        knowledgeCheck: {
          question: 'When declaring a brand-new variable in C++, what goes first?',
          options: ['The data type (like int)', 'A hashtag #', 'The number'],
          correctIndex: 0,
          explanation: 'C++ declarations start with the type, then the variable name: int power = 75;.',
        },
        introduction: {
          whatIsIt:
            'A C++ variable is a named slot in memory whose exact size and kind (whole number, decimal, text) is declared upfront.',
          whyUseIt:
            'Declaring the type upfront lets C++ reserve the exact amount of memory and run battles extraordinarily fast.',
          whenUseful:
            'Every score, HP counter, loop index, or damage number in C++ lives inside a typed variable.',
          analogy:
            'Think of labeled alchemy vials: an "int" vial only fits whole integers, while a "std::string" box holds words.',
        },
        detailedExplanation: {
          steps: [
            '1. To create a new variable in C++, write its type first: int power = 75;.',
            '2. Once created, DO NOT repeat int when updating it later—just write power = 90;.',
            '3. Send it to std::cout << power without quotes to print the stored number.',
            '4. Every declaration and assignment statement ends with a semicolon ;.',
          ],
          keyTerms: [
            { term: 'Declaration', definition: 'Introducing a new variable with its type (e.g. int hp;).' },
            { term: 'Initialization', definition: 'Giving a variable its starting value right when declared (int hp = 100;).' },
            { term: 'Static Typing', definition: 'Variable types are checked at compile time and cannot suddenly change from int to string.' },
          ],
          underTheHood:
            'When Clang compiles int power = 75;, it reserves 4 bytes of fast stack memory for power and encodes 75 directly in binary.',
          commonMistakes: [
            'Writing int power = 75; and later writing int power = 80; in the same block (redefinition error!). Omit int on the second line.',
            'Forgetting to initialize a variable before printing it—uninitialized C++ ints hold garbage memory!',
          ],
        },
        syntaxGuide: {
          syntaxPattern: 'int variable_name = value;\nvariable_name = new_value;',
          symbolBreakdown: [
            { symbol: 'int', meaning: 'Type keyword for whole numbers.' },
            { symbol: '=', meaning: 'Assignment operator storing the value on the right.' },
            { symbol: ';', meaning: 'Mandatory statement terminator.' },
          ],
          pythonVsCppDiff: [
            'Python writes power = 75; C++ writes int power = 75;.',
            'In Python, you can reassign power = "High" later; in C++, an int variable always stays an int.',
          ],
          commonSyntaxErrors: [
            'error: redefinition of "power" -> You wrote int power twice instead of power = ... on update.',
            'error: use of undeclared identifier -> You used a variable before declaring its type.',
          ],
        },
        workedExamples: [
          {
            tier: 'Beginner',
            title: 'Declaring & Printing an Integer',
            code: '#include <iostream>\n\nint main() {\n    int hp = 100;\n    std::cout << hp << std::endl;\n    return 0;\n}',
            lineByLine: [
              { code: 'int hp = 100;', explanation: 'Creates integer variable hp with value 100.' },
              { code: 'std::cout << hp << std::endl;', explanation: 'Outputs 100.' },
            ],
            expectedOutput: '100',
            howOutputIsProduced: 'hp resolves to 100 and streams to stdout.',
          },
          {
            tier: 'Intermediate',
            title: 'Updating a Declared Variable',
            code: '#include <iostream>\n\nint main() {\n    int coins = 50;\n    coins = 85;\n    std::cout << coins << std::endl;\n    return 0;\n}',
            lineByLine: [
              { code: 'int coins = 50;', explanation: 'Declares coins as int and sets it to 50.' },
              { code: 'coins = 85;', explanation: 'Updates coins without repeating int.' },
            ],
            expectedOutput: '85',
            howOutputIsProduced: 'Line 5 overwrites 50 with 85 before std::cout reads coins.',
          },
          {
            tier: 'Battle Practical',
            title: 'Two Battle Stats Stored Together',
            code: '#include <iostream>\n\nint main() {\n    int power = 75;\n    int energy = 3;\n    std::cout << "Power: " << power << " Energy: " << energy << std::endl;\n    return 0;\n}',
            lineByLine: [
              { code: 'int power = 75;', explanation: 'Stores shield frequency 75.' },
              { code: 'int energy = 3;', explanation: 'Stores available energy.' },
              { code: 'std::cout << ...', explanation: 'Combines text labels and variables on one line.' },
            ],
            expectedOutput: 'Power: 75 Energy: 3',
            howOutputIsProduced: 'Each << pushes labels and variable values sequentially into std::cout.',
          },
        ],
        practice: {
          predictOutput: {
            prompt: 'What does this C++ code output?',
            code: '#include <iostream>\nint main() {\n    int atk = 20;\n    atk = 35;\n    std::cout << atk << std::endl;\n    return 0;\n}',
            options: ['35', '20', 'atk'],
            correctIndex: 0,
            explanation: 'atk starts at 20, gets updated to 35, and then prints 35.',
          },
          fillBlank: {
            prompt: 'Declare an integer variable named shield set to 40.',
            templateBefore: '',
            templateAfter: ' shield = 40;',
            acceptedAnswers: ['int'],
            hint: '3-letter C++ keyword for whole numbers.',
            explanation: 'int shield = 40; declares an integer variable in C++.',
          },
          findError: {
            prompt: 'Why does this C++ snippet fail to compile?',
            buggyCode: 'int hp = 100;\nint hp = 80;',
            options: ['Redefinition of hp (omit int on line 2)', '100 is invalid', 'Missing quotes around 80'],
            correctIndex: 0,
            explanation: 'Write hp = 80; on the second line instead of re-declaring int hp.',
          },
          miniCoding: {
            prompt: 'Declare int speed = 90; inside main() and print it with std::cout.',
            starterCode: '#include <iostream>\n\nint main() {\n    // Declare speed = 90 and print it\n    return 0;\n}\n',
            solutionCode: '#include <iostream>\n\nint main() {\n    int speed = 90;\n    std::cout << speed << std::endl;\n    return 0;\n}\n',
            expectedStdoutIncludes: ['90'],
            hint: 'Write int speed = 90; followed by std::cout << speed << std::endl;.',
          },
          knowledgeCheck: {
            question: 'When declaring a brand-new variable in C++, what goes first?',
            options: ['The data type (like int)', 'A hashtag #', 'The number'],
            correctIndex: 0,
            explanation: 'C++ declarations start with the type, then the variable name: int power = 75;.',
          },
        },
      },
    },
  },

  // =========================================================
  // LEVEL 3 — DATA TYPES
  // =========================================================
  {
    id: 'w1_datatypes',
    worldId: 1,
    regionOrder: 3,
    conceptId: 'datatypes',
    requiredConcepts: ['output', 'variables', 'datatypes'],
    regionName: 'Crystal Dew Meadow',
    mapCoords: { x: 21, y: 50 },
    encounterType: 'wild',
    enemyName: 'Wild Bubblix',
    enemyCreatureId: 'bubblix',
    enemyLevel: 3,
    enemyMaxHp: 90,
    enemyAttack: 14,
    enemyIntent: 'Dew Splash (14 dmg)',
    cardUsedId: 'card_element_tag',
    objectiveTitle: 'Classify Creature Data Types',
    objectiveDescription:
      'Create a string element = "Water", an integer level = 3, and a boolean is_ready = True (true in C++), then print "Water Lv3"!',
    rewardXp: 70,
    rewardCoins: 38,
    python: {
      starterCode:
        '# Set element (str), level (int), and is_ready (bool)\nelement = ""\nlevel = 0\nis_ready = False\n\nif is_ready:\n    print(f"{element} Lv{level}")\n',
      solutionCode:
        'element = "Water"\nlevel = 3\nis_ready = True\n\nif is_ready:\n    print(f"{element} Lv{level}")\n',
      harnessCode: `
if not isinstance(globals().get("element"), str) or element != "Water":
    print("__CQ_HARNESS__:FAIL:Set element = 'Water' as a string.")
elif not isinstance(globals().get("level"), int) or isinstance(globals().get("level"), bool) or level != 3:
    print("__CQ_HARNESS__:FAIL:Set level = 3 as an int.")
elif globals().get("is_ready") is not True:
    print("__CQ_HARNESS__:FAIL:Set is_ready = True (capital T boolean).")
else:
    print("__CQ_HARNESS__:PASS")
`,
      expectedStdoutIncludes: ['Water Lv3'],
      targetConceptPattern: 'element\\s*=\\s*["\']Water["\'][\\s\\S]*is_ready\\s*=\\s*True',
      targetConceptName: 'str, int, and bool data types',
      efficiencyTip: 'Keep string quotes on "Water", no quotes on 3, and capital True for the boolean.',
      fieldGuide: {
        conceptTitle: 'Data Types: Numbers, Text & Booleans',
        conceptTag: 'Level 3 · Data Types',
        summary:
          'Every value in programming has a type: integers (whole numbers), floats (decimals), strings (text), and booleans (True/False switches).',
        analogy:
          'Just as RPGs separate Gold Coins (whole numbers), Accuracy (decimals like 0.95), Names ("Bubblix"), and Alive? (True/False), code uses different data types for each.',
        demoType: 'datatype',
        syntaxTitle: 'int (3) | float (1.5) | str ("Water") | bool (True)',
        exampleCode: 'name = "Bubblix"\nhp = 120\ncrit_rate = 1.5\nis_awake = True',
        lineByLine: [
          { code: '"Bubblix"', explanation: 'str (String): text inside quotes.' },
          { code: '120', explanation: 'int (Integer): whole number without decimals or quotes.' },
          { code: '1.5', explanation: 'float: decimal number.' },
          { code: 'True', explanation: 'bool (Boolean): either True or False (capitalized in Python).' },
        ],
        knowledgeCheck: {
          question: 'Which value is a Python boolean (bool)?',
          options: ['True', '"True"', '100'],
          correctIndex: 0,
          explanation: 'True and False without quotes are booleans; "True" in quotes is a string.',
        },
        introduction: {
          whatIsIt:
            'A data type tells the computer what kind of information a value represents and what operations are allowed on it (you can multiply numbers, but not multiply two names!).',
          whyUseIt:
            'Using the right data type prevents weird bugs—like trying to add "5" + 5 (text plus number) or storing true/false switches cleanly.',
          whenUseful:
            'Every single time you create a variable, you choose whether it holds whole numbers (int), decimals (float), words (str), or yes/no flags (bool).',
          analogy:
            'Think of kitchen containers: water goes in a bottle, flour in a jar, and an on/off light switch only flips True or False.',
        },
        detailedExplanation: {
          steps: [
            '1. int (Integer): Whole numbers like -5, 0, 42, 120. No decimal point, no quotes.',
            '2. float (Floating-Point): Numbers with a decimal point like 1.5, 0.75, 99.9.',
            '3. str (String): Words, letters, or symbols inside quotes like "Water" or \'Fire\'.',
            '4. bool (Boolean): Only two possible values—True or False (always capitalized in Python, no quotes!).',
            '5. You can inspect any value’s type in Python using type(x), e.g., type("Water") returns <class \'str\'>.',
          ],
          keyTerms: [
            { term: 'int', definition: 'Whole number with no decimal part.' },
            { term: 'float', definition: 'Decimal number such as 2.5 or 0.5.' },
            { term: 'str', definition: 'Text enclosed in quotes.' },
            { term: 'bool', definition: 'Truth value: True or False.' },
          ],
          underTheHood:
            'Even though "75" and 75 look alike to humans, inside computer memory 75 is stored in binary math format while "75" is stored as two text character codes ("7" and "5").',
          commonMistakes: [
            'Writing true instead of True in Python (lowercase true causes NameError!).',
            'Wrapping numbers in quotes like level = "3" when you want to do math with them.',
          ],
        },
        syntaxGuide: {
          syntaxPattern: 'level = 3         # int\nboost = 1.5       # float\nelement = "Water" # str\nready = True      # bool',
          symbolBreakdown: [
            { symbol: 'True / False', meaning: 'Capital T and F in Python (no quotes).' },
            { symbol: 'f"{a} {b}"', meaning: 'f-string lets you smoothly drop variables inside { } within a string.' },
          ],
          pythonVsCppDiff: [
            'Python booleans are True and False (capitalized); C++ booleans are true and false (lowercase).',
            'Python uses str ("text") automatically; C++ uses std::string (requiring #include <string>) and double for decimals.',
          ],
          commonSyntaxErrors: [
            'NameError: name \'true\' is not defined -> Capitalize True in Python.',
            'TypeError: can only concatenate str (not "int") to str -> Use f"{element} Lv{level}" instead of +.',
          ],
        },
        workedExamples: [
          {
            tier: 'Beginner',
            title: 'Four Core Python Types',
            code: 'name = "Bubblix"\nlevel = 3\nweight = 14.5\nis_wild = True\nprint(type(name), type(level), type(weight), type(is_wild))',
            lineByLine: [
              { code: 'name = "Bubblix"', explanation: 'Creates a str.' },
              { code: 'level = 3', explanation: 'Creates an int.' },
              { code: 'weight = 14.5', explanation: 'Creates a float.' },
              { code: 'is_wild = True', explanation: 'Creates a bool.' },
            ],
            expectedOutput: "<class 'str'> <class 'int'> <class 'float'> <class 'bool'>",
            howOutputIsProduced: 'type() inspects each variable and prints its Python class name.',
          },
          {
            tier: 'Intermediate',
            title: 'Number vs String Difference',
            code: 'print(5 + 5)\nprint("5" + "5")',
            lineByLine: [
              { code: 'print(5 + 5)', explanation: 'Adds two ints -> 10.' },
              { code: 'print("5" + "5")', explanation: 'Glues two strings together -> "55".' },
            ],
            expectedOutput: '10\n55',
            howOutputIsProduced: 'Data types decide what + means: addition for ints, joining text for strings!',
          },
          {
            tier: 'Battle Practical',
            title: 'Creature Status Card with f-string',
            code: 'element = "Water"\nlevel = 3\nmultiplier = 1.25\nprint(f"{element} Lv{level} ({multiplier}x)")',
            lineByLine: [
              { code: 'f"{element} Lv{level} ({multiplier}x)"', explanation: 'Safely formats str, int, and float into one message.' },
            ],
            expectedOutput: 'Water Lv3 (1.25x)',
            howOutputIsProduced: 'Python evaluates each {variable} inside the f-string and inserts its value cleanly.',
          },
        ],
        practice: {
          predictOutput: {
            prompt: 'What does print("3" + "4") display in Python?',
            code: 'print("3" + "4")',
            options: ['34', '7', '3 + 4'],
            correctIndex: 0,
            explanation: 'Because "3" and "4" are strings, + joins them side by side into "34".',
          },
          fillBlank: {
            prompt: 'Assign a Python boolean value representing "yes, shield is active".',
            templateBefore: 'shield_active = ',
            templateAfter: '',
            acceptedAnswers: ['True'],
            hint: 'Python booleans start with a capital letter and have no quotes.',
            explanation: 'True (capital T, no quotes) is Python’s boolean truth value.',
          },
          findError: {
            prompt: 'Spot the error in this Python boolean assignment:',
            buggyCode: 'is_ready = true\nprint(is_ready)',
            options: ['true must be capitalized as True', 'is_ready needs quotes', 'print cannot print booleans'],
            correctIndex: 0,
            explanation: 'Python requires capital True and False.',
          },
          miniCoding: {
            prompt: 'Create title = "Ice" (str) and tier = 2 (int), then print f"{title} {tier}".',
            starterCode: 'title = ""\ntier = 0\nprint(f"{title} {tier}")\n',
            solutionCode: 'title = "Ice"\ntier = 2\nprint(f"{title} {tier}")\n',
            expectedStdoutIncludes: ['Ice 2'],
            hint: 'Assign title = "Ice" and tier = 2.',
          },
          knowledgeCheck: {
            question: 'Which value is a Python boolean (bool)?',
            options: ['True', '"True"', '100'],
            correctIndex: 0,
            explanation: 'True and False without quotes are booleans; "True" in quotes is a string.',
          },
        },
      },
    },
    cpp: {
      starterCode:
        '#include <iostream>\n#include <string>\n\nint main() {\n    std::string element = "";\n    int level = 0;\n    bool is_ready = false;\n\n    if (is_ready) {\n        std::cout << element << " Lv" << level << std::endl;\n    }\n    return 0;\n}\n',
      solutionCode:
        '#include <iostream>\n#include <string>\n\nint main() {\n    std::string element = "Water";\n    int level = 3;\n    bool is_ready = true;\n\n    if (is_ready) {\n        std::cout << element << " Lv" << level << std::endl;\n    }\n    return 0;\n}\n',
      expectedStdoutIncludes: ['Water Lv3'],
      targetConceptPattern: 'std::string\\s+element\\s*=\\s*"Water"[\\s\\S]*bool\\s+is_ready\\s*=\\s*true',
      targetConceptName: 'std::string, int, and bool types',
      efficiencyTip: 'Use std::string for text, int for whole numbers, and lowercase true for bool.',
      fieldGuide: {
        conceptTitle: 'C++ Data Types',
        conceptTag: 'Level 3 · C++ Data Types',
        summary:
          'C++ makes every data type explicit: int for whole numbers, double for decimals, std::string for text, char for a single letter, and bool for true/false.',
        analogy:
          'Every C++ drawer has an engraved metal plaque—int, double, std::string, or bool—so the compiler guarantees nothing wrong goes inside.',
        demoType: 'datatype',
        syntaxTitle: 'int (3) | double (1.5) | std::string ("Water") | bool (true)',
        exampleCode: '#include <string>\nstd::string name = "Bubblix";\nint hp = 120;\ndouble crit = 1.5;\nbool awake = true;',
        lineByLine: [
          { code: 'int hp = 120;', explanation: 'Whole numbers.' },
          { code: 'double crit = 1.5;', explanation: 'High-precision decimal number.' },
          { code: 'std::string name = "Bubblix";', explanation: 'Text string (needs #include <string>).' },
          { code: 'bool awake = true;', explanation: 'Lowercase true or false.' },
        ],
        knowledgeCheck: {
          question: 'Which C++ type is best for decimal multipliers like 1.5?',
          options: ['double', 'int', 'bool'],
          correctIndex: 0,
          explanation: 'double stores decimal numbers accurately, whereas int drops everything after the decimal point.',
        },
        introduction: {
          whatIsIt:
            'C++ is statically typed, meaning every variable announces its exact data type when created so the compiler knows how much memory to allocate and how to operate on it.',
          whyUseIt:
            'Explicit types let C++ prevent accidental mismatches (like multiplying a word by 2) before the program even runs.',
          whenUseful:
            'Every single C++ variable declaration uses one of these core types.',
          analogy:
            'Think of shipping crates marked "Liquid" (double), "Whole Bricks" (int), "Scrolls" (std::string), or "Toggle Switch" (bool).',
        },
        detailedExplanation: {
          steps: [
            '1. int stores whole integers (no decimals). If you assign 3.9 to an int, C++ truncates it to 3!',
            '2. double stores floating-point decimal numbers like 1.25 or 99.5.',
            '3. std::string (requiring #include <string>) stores words inside double quotes "...".',
            '4. char stores ONE single character inside single quotes, e.g., char grade = \'S\';.',
            '5. bool stores true or false (all lowercase in C++). When printed with std::cout, true prints as 1 and false prints as 0.',
          ],
          keyTerms: [
            { term: 'double', definition: 'Standard C++ decimal number type (double-precision float).' },
            { term: 'std::string', definition: 'C++ text container from the <string> header.' },
            { term: 'bool', definition: 'Stores lowercase true or false.' },
          ],
          underTheHood:
            'C++ compiles directly to CPU instructions: int uses integer registers, double uses floating-point registers, and bool takes 1 byte.',
          commonMistakes: [
            'Writing True instead of lowercase true (C++ uses lowercase true/false!).',
            'Forgetting #include <string> when using std::string.',
            'Putting 1.5 into an int—the .5 gets silently chopped off!',
          ],
        },
        syntaxGuide: {
          syntaxPattern: 'int lvl = 3;\ndouble boost = 1.5;\nstd::string tag = "Water";\nbool ok = true;',
          symbolBreakdown: [
            { symbol: 'std::string', meaning: 'Text type (double quotes).' },
            { symbol: 'char', meaning: 'Single character type (single quotes like \'A\').' },
            { symbol: 'true / false', meaning: 'Lowercase boolean literals in C++.' },
          ],
          pythonVsCppDiff: [
            'Python uses True/False; C++ uses lowercase true/false.',
            'C++ distinguishes double (decimals) from int (whole numbers) strictly at declaration.',
          ],
          commonSyntaxErrors: [
            'error: use of undeclared identifier "True" -> Use lowercase true in C++.',
            'error: implicit conversion from "const char*" to "int" -> Don’t store text in an int variable.',
          ],
        },
        workedExamples: [
          {
            tier: 'Beginner',
            title: 'Declaring All Four Core Types',
            code: '#include <iostream>\n#include <string>\n\nint main() {\n    std::string name = "Bubblix";\n    int level = 3;\n    double boost = 1.5;\n    bool ready = true;\n    std::cout << name << " " << level << " " << boost << " " << ready << std::endl;\n    return 0;\n}',
            lineByLine: [
              { code: 'std::string name = "Bubblix";', explanation: 'Text value.' },
              { code: 'double boost = 1.5;', explanation: 'Decimal value.' },
              { code: 'bool ready = true;', explanation: 'Prints as 1 in std::cout.' },
            ],
            expectedOutput: 'Bubblix 3 1.5 1',
            howOutputIsProduced: 'std::cout prints text, numbers, and prints bool true as 1.',
          },
          {
            tier: 'Intermediate',
            title: 'Why int vs double Matters',
            code: '#include <iostream>\n\nint main() {\n    int truncated = 9.8;\n    double exact = 9.8;\n    std::cout << truncated << " vs " << exact << std::endl;\n    return 0;\n}',
            lineByLine: [
              { code: 'int truncated = 9.8;', explanation: 'Drops .8 and keeps only 9.' },
              { code: 'double exact = 9.8;', explanation: 'Preserves 9.8 accurately.' },
            ],
            expectedOutput: '9 vs 9.8',
            howOutputIsProduced: 'Assigning a decimal to an int truncates the fractional digits.',
          },
          {
            tier: 'Battle Practical',
            title: 'Displaying Element Tag and Level',
            code: '#include <iostream>\n#include <string>\n\nint main() {\n    std::string element = "Water";\n    int level = 3;\n    std::cout << element << " Lv" << level << std::endl;\n    return 0;\n}',
            lineByLine: [
              { code: 'std::string element = "Water";', explanation: 'Stores creature element.' },
              { code: 'std::cout << element << " Lv" << level', explanation: 'Streams text and integer smoothly.' },
            ],
            expectedOutput: 'Water Lv3',
            howOutputIsProduced: 'Streams "Water", then " Lv", then 3 into one line.',
          },
        ],
        practice: {
          predictOutput: {
            prompt: 'What does this C++ code print?',
            code: '#include <iostream>\nint main() {\n    int x = 4.9;\n    std::cout << x << std::endl;\n    return 0;\n}',
            options: ['4', '4.9', '5'],
            correctIndex: 0,
            explanation: 'Storing 4.9 in an int chops off the decimal part (truncation), leaving 4.',
          },
          fillBlank: {
            prompt: 'Declare a decimal variable boost = 1.5 in C++.',
            templateBefore: '',
            templateAfter: ' boost = 1.5;',
            acceptedAnswers: ['double', 'float'],
            hint: 'Use the standard 6-letter C++ decimal type.',
            explanation: 'double boost = 1.5; stores decimal numbers cleanly in C++.',
          },
          findError: {
            prompt: 'What causes a compile error here?',
            buggyCode: 'bool ready = True;',
            options: ['True must be lowercase true in C++', 'bool needs quotes', '1 or 0 must be used instead of bool'],
            correctIndex: 0,
            explanation: 'C++ boolean keywords are lowercase true and false.',
          },
          miniCoding: {
            prompt: 'Create std::string title = "Ice"; and int tier = 2; then print "Ice 2".',
            starterCode: '#include <iostream>\n#include <string>\n\nint main() {\n    std::string title = "";\n    int tier = 0;\n    std::cout << title << " " << tier << std::endl;\n    return 0;\n}\n',
            solutionCode: '#include <iostream>\n#include <string>\n\nint main() {\n    std::string title = "Ice";\n    int tier = 2;\n    std::cout << title << " " << tier << std::endl;\n    return 0;\n}\n',
            expectedStdoutIncludes: ['Ice 2'],
            hint: 'Set title = "Ice"; and tier = 2;.',
          },
          knowledgeCheck: {
            question: 'Which C++ type is best for decimal multipliers like 1.5?',
            options: ['double', 'int', 'bool'],
            correctIndex: 0,
            explanation: 'double stores decimal numbers accurately, whereas int drops everything after the decimal point.',
          },
        },
      },
    },
  },

  // =========================================================
  // LEVEL 4 — OPERATORS
  // =========================================================
  {
    id: 'w1_operators',
    worldId: 1,
    regionOrder: 4,
    conceptId: 'operators',
    requiredConcepts: ['output', 'variables', 'datatypes', 'operators'],
    regionName: 'Spark Brook',
    mapCoords: { x: 25, y: 42 },
    encounterType: 'wild',
    enemyName: 'Wild Voltling',
    enemyCreatureId: 'voltling',
    enemyLevel: 4,
    enemyMaxHp: 98,
    enemyAttack: 16,
    enemyIntent: 'Static Charge (16 dmg)',
    cardUsedId: 'card_voltage_calc',
    objectiveTitle: 'Calculate Critical Voltage',
    objectiveDescription:
      'Multiply base_damage (20) by multiplier (3) and add bonus (15), then print the total damage (75).',
    rewardXp: 75,
    rewardCoins: 40,
    unlockCreatureId: 'voltling',
    python: {
      starterCode:
        'base_damage = 20\nmultiplier = 3\nbonus = 15\n\n# Compute total = base_damage * multiplier + bonus\ntotal = 0\nprint(total)\n',
      solutionCode:
        'base_damage = 20\nmultiplier = 3\nbonus = 15\ntotal = base_damage * multiplier + bonus\nprint(total)\n',
      expectedStdoutIncludes: ['75'],
      targetConceptPattern: 'base_damage\\s*\\*\\s*multiplier\\s*\\+\\s*bonus',
      targetConceptName: 'arithmetic operators (* and +)',
      efficiencyTip: 'Calculate dynamically with base_damage * multiplier + bonus instead of typing 75 directly.',
      fieldGuide: {
        conceptTitle: 'Arithmetic & Comparison Operators',
        conceptTag: 'Level 4 · Operators',
        summary:
          'Operators are symbols that transform or compare values: + (add), - (subtract), * (multiply), / (divide), and % (remainder).',
        analogy:
          'Just like RPG stat formulas, multiplication (*) runs before addition (+) unless parentheses group things first.',
        demoType: 'operator',
        syntaxTitle: 'total = base_damage * multiplier + bonus',
        exampleCode: 'atk = 15\ncrit = atk * 2 + 5\nprint(crit)  # 35',
        lineByLine: [
          { code: 'atk * 2', explanation: 'Multiplies atk by 2 first (30).' },
          { code: '+ 5', explanation: 'Adds 5 afterward (35).' },
        ],
        knowledgeCheck: {
          question: 'What does 10 + 5 * 2 evaluate to?',
          options: ['20', '30', '25'],
          correctIndex: 0,
          explanation: 'Multiplication happens before addition: 5 * 2 = 10, then 10 + 10 = 20.',
        },
        introduction: {
          whatIsIt:
            'Operators are action symbols (+, -, *, /, %, ==, <, >) that tell the computer to calculate a new number or compare two values.',
          whyUseIt:
            'Hardcoding numbers like 75 only works once. Using operators lets your creatures compute damage, shield blocks, remainders, and level-ups dynamically for ANY stats!',
          whenUseful:
            'Every time you compute totals, percentages, critical multipliers, or check whether HP dropped below zero.',
          analogy:
            'Think of variables as ingredients and operators as cooking tools: * scales a recipe up, + mixes ingredients together, and % checks what is left over.',
        },
        detailedExplanation: {
          steps: [
            '1. Arithmetic operators: + (add), - (subtract), * (multiply), / (divide), and % (modulo / remainder after division).',
            '2. Operator Precedence (PEMDAS): Parentheses ( ) go first, then * / %, and finally + -.',
            '3. In Python, / always returns a decimal float (7 / 2 == 3.5), while // gives whole-number floor division (7 // 2 == 3).',
            '4. Modulo % returns the remainder: 10 % 3 gives 1 (useful for checking even/odd or energy cycles!).',
            '5. Shorthand update: hp -= 10 is a neat shortcut for hp = hp - 10.',
          ],
          keyTerms: [
            { term: 'Precedence', definition: 'The order in which math symbols execute (* and / run before + and -).' },
            { term: 'Modulo (%)', definition: 'Returns the remainder left over after division (e.g., 7 % 2 == 1).' },
            { term: 'Floor Division (//)', definition: 'Divides and drops the decimal remainder in Python (7 // 2 == 3).' },
          ],
          underTheHood:
            'The CPU’s Arithmetic Logic Unit (ALU) executes +, -, *, and % directly on binary numbers in fractions of a nanosecond.',
          commonMistakes: [
            'Forgetting parentheses when you want addition first: (10 + 5) * 2 is 30, whereas 10 + 5 * 2 is 20!',
            'Using x for multiplication instead of * (always use the asterisk *).',
            'Dividing by 0 causes a ZeroDivisionError!',
          ],
        },
        syntaxGuide: {
          syntaxPattern: 'a + b   a - b   a * b   a / b   a // b   a % b',
          symbolBreakdown: [
            { symbol: '*', meaning: 'Multiplication (never use x).' },
            { symbol: '/', meaning: 'True decimal division in Python (10 / 4 == 2.5).' },
            { symbol: '//', meaning: 'Integer floor division in Python (10 // 4 == 2).' },
            { symbol: '%', meaning: 'Remainder after division (10 % 4 == 2).' },
          ],
          pythonVsCppDiff: [
            'In Python, 7 / 2 equals 3.5. In C++, 7 / 2 between two ints drops the remainder and equals 3!',
            'Python has // for integer division; C++ uses / when both operands are ints.',
          ],
          commonSyntaxErrors: [
            'SyntaxError: invalid syntax -> Used 2(base) instead of 2 * base.',
            'ZeroDivisionError: division by zero -> Denominator evaluated to 0.',
          ],
        },
        workedExamples: [
          {
            tier: 'Beginner',
            title: 'Basic Math & Order of Operations',
            code: 'a = 10\nb = 4\nprint(a + b * 2)\nprint((a + b) * 2)',
            lineByLine: [
              { code: 'a + b * 2', explanation: '4 * 2 runs first (8), then 10 + 8 = 18.' },
              { code: '(a + b) * 2', explanation: 'Parentheses run first (14), then 14 * 2 = 28.' },
            ],
            expectedOutput: '18\n28',
            howOutputIsProduced: 'Multiplication precedes addition unless parentheses override the order.',
          },
          {
            tier: 'Intermediate',
            title: 'Remainder (%) and Shorthand Updates',
            code: 'energy = 11\nleftover = energy % 3\nenergy -= 3\nprint(leftover)\nprint(energy)',
            lineByLine: [
              { code: '11 % 3', explanation: '3 fits into 11 three times (9) with 2 left over.' },
              { code: 'energy -= 3', explanation: 'Same as energy = energy - 3 -> 8.' },
            ],
            expectedOutput: '2\n8',
            howOutputIsProduced: '% extracts the remainder 2, while -= subtracts 3 from energy.',
          },
          {
            tier: 'Battle Practical',
            title: 'Calculating Critical Hit Voltage',
            code: 'base = 20\nmult = 3\nbonus = 15\ntotal = base * mult + bonus\nprint(total)',
            lineByLine: [
              { code: 'base * mult + bonus', explanation: 'Computes 20 * 3 = 60, then + 15 = 75.' },
            ],
            expectedOutput: '75',
            howOutputIsProduced: 'Combining variables with operators computes the exact 75 voltage blast.',
          },
        ],
        practice: {
          predictOutput: {
            prompt: 'What does this Python snippet print?',
            code: 'x = 17 % 5\ny = 17 // 5\nprint(x, y)',
            options: ['2 3', '3 2', '2 3.4'],
            correctIndex: 0,
            explanation: '5 goes into 17 three times (// gives 3) with remainder 2 (% gives 2).',
          },
          fillBlank: {
            prompt: 'Use the remainder operator to find what is left when 13 energy is split into groups of 4.',
            templateBefore: 'rem = 13 ',
            templateAfter: ' 4',
            acceptedAnswers: ['%'],
            hint: 'Percent sign computes the modulo remainder.',
            explanation: '13 % 4 equals 1.',
          },
          findError: {
            prompt: 'Why does this Python calculation crash or fail?',
            buggyCode: 'damage = 2(10 + 5)\nprint(damage)',
            options: ['Missing * between 2 and (10 + 5)', 'Parentheses are illegal in Python', 'print cannot print damage'],
            correctIndex: 0,
            explanation: 'Python requires explicit multiplication: 2 * (10 + 5).',
          },
          miniCoding: {
            prompt: 'Compute shield = (12 + 8) * 2 and print shield (40).',
            starterCode: 'shield = 0\nprint(shield)\n',
            solutionCode: 'shield = (12 + 8) * 2\nprint(shield)\n',
            expectedStdoutIncludes: ['40'],
            hint: 'Write shield = (12 + 8) * 2.',
          },
          knowledgeCheck: {
            question: 'What does 10 + 5 * 2 evaluate to?',
            options: ['20', '30', '25'],
            correctIndex: 0,
            explanation: 'Multiplication happens before addition: 5 * 2 = 10, then 10 + 10 = 20.',
          },
        },
      },
    },
    cpp: {
      starterCode:
        '#include <iostream>\n\nint main() {\n    int base_damage = 20;\n    int multiplier = 3;\n    int bonus = 15;\n    int total = 0;\n    // Compute total = base_damage * multiplier + bonus\n    std::cout << total << std::endl;\n    return 0;\n}\n',
      solutionCode:
        '#include <iostream>\n\nint main() {\n    int base_damage = 20;\n    int multiplier = 3;\n    int bonus = 15;\n    int total = base_damage * multiplier + bonus;\n    std::cout << total << std::endl;\n    return 0;\n}\n',
      expectedStdoutIncludes: ['75'],
      targetConceptPattern: 'base_damage\\s*\\*\\s*multiplier\\s*\\+\\s*bonus',
      targetConceptName: 'C++ arithmetic operators',
      efficiencyTip: 'Use base_damage * multiplier + bonus so your formula works for any stats.',
      fieldGuide: {
        conceptTitle: 'Operators in C++',
        conceptTag: 'Level 4 · C++ Operators',
        summary:
          'C++ uses +, -, *, /, and % to compute battle damage, shields, and remainders—with a super-important rule for integer division!',
        analogy:
          'Think of integer division (7 / 2 == 3) as dividing 7 gold coins evenly among 2 trainers: each gets 3 whole coins, and 7 % 2 gives the 1 leftover coin!',
        demoType: 'operator',
        syntaxTitle: 'int total = base_damage * multiplier + bonus;',
        exampleCode: 'int atk = 15;\nint crit = atk * 2 + 5;\nstd::cout << crit << std::endl;',
        lineByLine: [
          { code: 'atk * 2', explanation: 'Multiplies atk by 2 first (30).' },
          { code: '+ 5', explanation: 'Adds 5 afterward (35).' },
        ],
        knowledgeCheck: {
          question: 'In C++, what is the result of int x = 9 / 2;?',
          options: ['4', '4.5', '5'],
          correctIndex: 0,
          explanation: 'Dividing two ints in C++ performs integer division, dropping the remainder to give 4.',
        },
        introduction: {
          whatIsIt:
            'C++ operators perform arithmetic (+, -, *, /, %), shorthand updates (+=, -=, ++), and comparisons (==, !=, <, >).',
          whyUseIt:
            'Formulas written with operators let your C++ program adapt dynamically to creature levels and buffs.',
          whenUseful:
            'Used in damage formulas, health updates, counters, and condition tests.',
          analogy:
            'Integer / and % work like a treasure splitter: / tells you how many whole chests each hero gets, while % tells you what stays behind.',
        },
        detailedExplanation: {
          steps: [
            '1. Standard operators: +, -, *, /, % follow standard math precedence (parentheses first, then * / %, then + -).',
            '2. Integer Division Rule: When BOTH sides of / are ints (like 7 / 2), C++ truncates the decimal and returns 3.',
            '3. If you want decimal division in C++, make at least one number a double (e.g. 7.0 / 2 gives 3.5).',
            '4. Increment shortcut: count++ adds 1 to count; hp -= 15 subtracts 15 from hp.',
          ],
          keyTerms: [
            { term: 'Integer Division', definition: 'Dividing two ints discards the fractional remainder.' },
            { term: 'Increment (++)', definition: 'Adds 1 to a numeric variable (i++).' },
            { term: 'Modulo (%)', definition: 'Returns the integer remainder after division.' },
          ],
          underTheHood:
            'C++ matches the operator instruction to the variable types at compile time—integer division maps to CPU IDIV, while double division maps to floating-point FDIV.',
          commonMistakes: [
            'Writing double ratio = 1 / 2; expecting 0.5—because 1 and 2 are both ints, 1 / 2 computes 0 first! Write 1.0 / 2.0.',
            'Using single = instead of == when comparing values.',
          ],
        },
        syntaxGuide: {
          syntaxPattern: 'int total = a * b + c;\nint rem = a % b;\ni++;',
          symbolBreakdown: [
            { symbol: '7 / 2', meaning: 'Equals 3 (both are int).' },
            { symbol: '7.0 / 2', meaning: 'Equals 3.5 (double division).' },
            { symbol: '++ / --', meaning: 'Add 1 or subtract 1.' },
          ],
          pythonVsCppDiff: [
            'In Python 7 / 2 == 3.5; in C++ 7 / 2 == 3.',
            'C++ supports ++ and -- shortcuts; Python uses += 1 and -= 1.',
          ],
          commonSyntaxErrors: [
            'Forgetting * between numbers and parentheses like 2(x + 1).',
            'Using % on double values (% only works on integer types in C++).',
          ],
        },
        workedExamples: [
          {
            tier: 'Beginner',
            title: 'Precedence with Parentheses',
            code: '#include <iostream>\n\nint main() {\n    std::cout << 10 + 4 * 2 << std::endl;\n    std::cout << (10 + 4) * 2 << std::endl;\n    return 0;\n}',
            lineByLine: [
              { code: '10 + 4 * 2', explanation: '4 * 2 = 8, then 10 + 8 = 18.' },
              { code: '(10 + 4) * 2', explanation: '14 * 2 = 28.' },
            ],
            expectedOutput: '18\n28',
            howOutputIsProduced: 'C++ evaluates * before +, unless ( ) changes grouping.',
          },
          {
            tier: 'Intermediate',
            title: 'Integer Division vs Decimal Division',
            code: '#include <iostream>\n\nint main() {\n    std::cout << 7 / 2 << std::endl;\n    std::cout << 7.0 / 2 << std::endl;\n    std::cout << 7 % 2 << std::endl;\n    return 0;\n}',
            lineByLine: [
              { code: '7 / 2', explanation: 'Int division -> 3.' },
              { code: '7.0 / 2', explanation: 'Double division -> 3.5.' },
              { code: '7 % 2', explanation: 'Remainder -> 1.' },
            ],
            expectedOutput: '3\n3.5\n1',
            howOutputIsProduced: 'Having 7.0 switches C++ from integer division to decimal division.',
          },
          {
            tier: 'Battle Practical',
            title: 'Voltling Damage Formula',
            code: '#include <iostream>\n\nint main() {\n    int base = 20;\n    int mult = 3;\n    int bonus = 15;\n    int total = base * mult + bonus;\n    std::cout << total << std::endl;\n    return 0;\n}',
            lineByLine: [
              { code: 'base * mult + bonus', explanation: 'Computes 20 * 3 + 15 = 75.' },
            ],
            expectedOutput: '75',
            howOutputIsProduced: 'Stores the calculated 75 in total and prints it.',
          },
        ],
        practice: {
          predictOutput: {
            prompt: 'What does this C++ program print?',
            code: '#include <iostream>\nint main() {\n    double half = 1 / 2;\n    std::cout << half << std::endl;\n    return 0;\n}',
            options: ['0', '0.5', '1'],
            correctIndex: 0,
            explanation: '1 and 2 are both integers, so 1 / 2 evaluates to integer 0 before being stored in half!',
          },
          fillBlank: {
            prompt: 'Use C++ modulo to get the remainder of 14 divided by 5.',
            templateBefore: 'int rem = 14 ',
            templateAfter: ' 5;',
            acceptedAnswers: ['%'],
            hint: 'Same remainder symbol as Python.',
            explanation: '14 % 5 evaluates to 4.',
          },
          findError: {
            prompt: 'Why will this C++ code NOT print 2.5?',
            buggyCode: 'double result = 5 / 2;\nstd::cout << result << std::endl;',
            options: ['Both 5 and 2 are ints so 5 / 2 produces 2 (use 5.0 / 2)', 'double cannot store 2.5', 'std::cout rounds down'],
            correctIndex: 0,
            explanation: 'Make at least one operand a decimal like 5.0 / 2 to perform floating-point division.',
          },
          miniCoding: {
            prompt: 'Compute int shield = (12 + 8) * 2; inside main() and print 40.',
            starterCode: '#include <iostream>\n\nint main() {\n    int shield = 0;\n    std::cout << shield << std::endl;\n    return 0;\n}\n',
            solutionCode: '#include <iostream>\n\nint main() {\n    int shield = (12 + 8) * 2;\n    std::cout << shield << std::endl;\n    return 0;\n}\n',
            expectedStdoutIncludes: ['40'],
            hint: 'Assign int shield = (12 + 8) * 2;.',
          },
          knowledgeCheck: {
            question: 'In C++, what is the result of int x = 9 / 2;?',
            options: ['4', '4.5', '5'],
            correctIndex: 0,
            explanation: 'Dividing two ints in C++ drops the remainder, giving 4.',
          },
        },
      },
    },
  },

  // =========================================================
  // LEVEL 5 — CONDITIONALS (IF / ELSE)
  // =========================================================
  {
    id: 'w1_conditions',
    worldId: 1,
    regionOrder: 5,
    conceptId: 'conditions',
    requiredConcepts: ['output', 'variables', 'datatypes', 'operators', 'conditions'],
    regionName: 'Crossroads Watch',
    mapCoords: { x: 16, y: 31 },
    encounterType: 'trainer',
    enemyName: 'Trainer Mira',
    enemyCreatureId: 'pyrokit',
    enemyLevel: 5,
    enemyMaxHp: 110,
    enemyAttack: 18,
    enemyIntent: 'Incoming: Fireball!',
    cardUsedId: 'card_aqua_ward',
    objectiveTitle: 'Elemental Counter Shield',
    objectiveDescription:
      'Trainer Mira is casting "Fire"! Write an if/else condition: if enemy_attack == "Fire", print "Water Shield", otherwise print "Stone Shield".',
    rewardXp: 90,
    rewardCoins: 45,
    unlockCreatureId: 'pebblor',
    python: {
      starterCode:
        'enemy_attack = "Fire"\n\n# Write an if / else statement to pick the right counter shield\nif enemy_attack == "Fire":\n    print("...")\nelse:\n    print("Stone Shield")\n',
      solutionCode:
        'enemy_attack = "Fire"\nif enemy_attack == "Fire":\n    print("Water Shield")\nelse:\n    print("Stone Shield")\n',
      harnessCode: `
if "enemy_attack" not in globals():
    print("__CQ_HARNESS__:FAIL:Keep the enemy_attack variable.")
else:
    print("__CQ_HARNESS__:PASS")
`,
      expectedStdoutIncludes: ['Water Shield'],
      targetConceptPattern: '\\bif\\b[\\s\\S]*\\belse\\b',
      targetConceptName: 'if / else conditional branching',
      efficiencyTip: 'Use an if/else branch with == so your creature reacts dynamically to enemy_attack.',
      fieldGuide: {
        conceptTitle: 'Conditionals (if / elif / else)',
        conceptTag: 'Level 5 · Conditionals',
        summary:
          'Conditionals let your program make decisions! Your code asks a true/false question and picks which branch of instructions to run.',
        analogy:
          'Just like grabbing an umbrella IF it rains, and sunglasses ELSE—your creature inspects the enemy attack and picks the best counter!',
        demoType: 'condition',
        syntaxTitle: 'if condition:\n    ...\nelse:\n    ...',
        exampleCode: 'hp = 20\nif hp < 30:\n    print("Heal!")\nelse:\n    print("Attack!")',
        lineByLine: [
          { code: 'if enemy_attack == "Fire":', explanation: 'Compares with == and ends the header line with a colon (:).' },
          { code: '    print("Water Shield")', explanation: 'Indented 4 spaces—runs ONLY when condition is True.' },
          { code: 'else:', explanation: 'Fallback branch when the if condition is False.' },
        ],
        knowledgeCheck: {
          question: 'Which operator tests whether two values are equal in Python?',
          options: ['==', '=', '!='],
          correctIndex: 0,
          explanation: 'Single = assigns a value; double == compares two values for equality.',
        },
        introduction: {
          whatIsIt:
            'Conditionals (if, elif, else) allow a program to choose different actions depending on whether a comparison is True or False.',
          whyUseIt:
            'Real games cannot just run the exact same steps every turn. Creatures must heal when HP is low, block when a Fireball arrives, or celebrate when enemy HP hits 0.',
          whenUseful:
            'Whenever behavior depends on a rule, threshold, score, player choice, or elemental matchup.',
          analogy:
            'Imagine a fork in a forest trail with a sign: "IF dragon is awake -> Sneak; ELSE -> Walk boldly." You never take both paths at once—only the matching one!',
        },
        detailedExplanation: {
          steps: [
            '1. Write a comparison using == (equal), != (not equal), <, <=, >, or >=. This evaluates to True or False.',
            '2. Start with if <condition>: (notice the colon : at the end!).',
            '3. Indent the instructions inside the if block by 4 spaces. Everything indented belongs inside that decision.',
            '4. Use elif <other_condition>: ("else if") when checking extra choices in order.',
            '5. End with an optional else: block that runs when none of the earlier conditions were True.',
          ],
          keyTerms: [
            { term: 'Comparison Operator (==)', definition: 'Tests equality without modifying variables.' },
            { term: 'Indentation', definition: 'Leading spaces (usually 4) showing which lines belong inside an if or else block.' },
            { term: 'elif', definition: 'Python’s "else if" keyword for checking a second or third condition.' },
          ],
          underTheHood:
            'Python evaluates the boolean expression after if. If True, it jumps into the indented block and skips all following elif/else blocks. If False, it skips the indented block and checks the next branch.',
          commonMistakes: [
            'Using single = inside if: if x = 5: is a SyntaxError! Always use == for comparing.',
            'Forgetting the colon : at the end of if or else.',
            'Forgetting to indent the lines underneath if:',
          ],
        },
        syntaxGuide: {
          syntaxPattern: 'if score >= 90:\n    print("S Rank")\nelif score >= 60:\n    print("Pass")\nelse:\n    print("Retry")',
          symbolBreakdown: [
            { symbol: '==  !=  <  >', meaning: 'Comparison operators returning True or False.' },
            { symbol: 'and / or / not', meaning: 'Combine multiple conditions (e.g., hp > 0 and energy >= 2).' },
            { symbol: ':', meaning: 'Starts the indented code block.' },
          ],
          pythonVsCppDiff: [
            'Python uses colons + indentation and elif; C++ uses parentheses ( ), curly braces { }, and else if.',
            'Python writes and / or; C++ writes && / ||.',
          ],
          commonSyntaxErrors: [
            'IndentationError: expected an indented block -> Indent the line after if by 4 spaces.',
            'SyntaxError: invalid syntax -> Used = instead of == or missed the colon :.',
          ],
        },
        workedExamples: [
          {
            tier: 'Beginner',
            title: 'Simple if / else Health Check',
            code: 'hp = 25\nif hp < 30:\n    print("Use Potion!")\nelse:\n    print("Keep Attacking!")',
            lineByLine: [
              { code: 'if hp < 30:', explanation: '25 < 30 is True.' },
              { code: '    print("Use Potion!")', explanation: 'Executes because the condition was True.' },
              { code: 'else:', explanation: 'Skipped because the if branch already ran.' },
            ],
            expectedOutput: 'Use Potion!',
            howOutputIsProduced: 'Since hp is 25, hp < 30 evaluates to True, running only the first branch.',
          },
          {
            tier: 'Intermediate',
            title: 'Multi-Branch Elemental Matchup with elif',
            code: 'enemy = "Water"\nif enemy == "Fire":\n    print("2x Water Damage!")\nelif enemy == "Water":\n    print("2x Lightning Damage!")\nelse:\n    print("1x Normal Damage")',
            lineByLine: [
              { code: 'if enemy == "Fire":', explanation: 'False, so Python moves to elif.' },
              { code: 'elif enemy == "Water":', explanation: 'True! Runs this branch and skips else.' },
            ],
            expectedOutput: '2x Lightning Damage!',
            howOutputIsProduced: 'Checks top-to-bottom and executes the first matching condition.',
          },
          {
            tier: 'Battle Practical',
            title: 'Countering Mira’s Fireball',
            code: 'enemy_attack = "Fire"\nif enemy_attack == "Fire":\n    print("Water Shield")\nelse:\n    print("Stone Shield")',
            lineByLine: [
              { code: 'enemy_attack == "Fire"', explanation: 'Evaluates to True.' },
              { code: '    print("Water Shield")', explanation: 'Raises the counter shield.' },
            ],
            expectedOutput: 'Water Shield',
            howOutputIsProduced: 'Condition matches "Fire", printing "Water Shield".',
          },
        ],
        practice: {
          predictOutput: {
            prompt: 'What does this code print?',
            code: 'energy = 2\nif energy >= 3:\n    print("Ultimate")\nelse:\n    print("Basic")',
            options: ['Basic', 'Ultimate', 'Ultimate\nBasic'],
            correctIndex: 0,
            explanation: '2 >= 3 is False, so Python jumps straight to the else branch and prints Basic.',
          },
          fillBlank: {
            prompt: 'Complete the Python condition checking if shield is equal to 0.',
            templateBefore: 'if shield ',
            templateAfter: ' 0:',
            acceptedAnswers: ['=='],
            hint: 'Use two equals signs to compare.',
            explanation: '== checks equality in an if condition.',
          },
          findError: {
            prompt: 'What is wrong with this Python code?',
            buggyCode: 'if hp == 0\n    print("Fainted")',
            options: ['Missing colon : after 0', 'Should use = instead of ==', 'print needs a semicolon'],
            correctIndex: 0,
            explanation: 'Python if headers must always end with a colon (:).',
          },
          miniCoding: {
            prompt: 'Set hp = 15, and write an if/else that prints "Danger" when hp < 20 and "Safe" otherwise.',
            starterCode: 'hp = 15\n# Write your if/else below\n',
            solutionCode: 'hp = 15\nif hp < 20:\n    print("Danger")\nelse:\n    print("Safe")\n',
            expectedStdoutIncludes: ['Danger'],
            hint: 'Use if hp < 20: with 4 spaces of indentation.',
          },
          knowledgeCheck: {
            question: 'Which operator tests whether two values are equal in Python?',
            options: ['==', '=', '!='],
            correctIndex: 0,
            explanation: 'Single = assigns a value; double == compares two values for equality.',
          },
        },
      },
    },
    cpp: {
      starterCode:
        '#include <iostream>\n#include <string>\n\nint main() {\n    std::string enemy_attack = "Fire";\n    // Print "Water Shield" if enemy_attack == "Fire", else "Stone Shield"\n    if (enemy_attack == "Fire") {\n        std::cout << "..." << std::endl;\n    } else {\n        std::cout << "Stone Shield" << std::endl;\n    }\n    return 0;\n}\n',
      solutionCode:
        '#include <iostream>\n#include <string>\n\nint main() {\n    std::string enemy_attack = "Fire";\n    if (enemy_attack == "Fire") {\n        std::cout << "Water Shield" << std::endl;\n    } else {\n        std::cout << "Stone Shield" << std::endl;\n    }\n    return 0;\n}\n',
      expectedStdoutIncludes: ['Water Shield'],
      targetConceptPattern: '\\bif\\s*\\([\\s\\S]*\\belse\\b',
      targetConceptName: 'C++ if / else branching',
      efficiencyTip: 'Wrap the condition in ( ) and each branch body in { }.',
      fieldGuide: {
        conceptTitle: 'Conditionals (if / else) in C++',
        conceptTag: 'Level 5 · C++ Branching',
        summary:
          'In C++, if statements place their condition inside parentheses () and group the branch instructions inside curly braces { }.',
        analogy:
          'Curly braces { } are stone castle walls enclosing each decision room so C++ knows exactly what runs in each branch.',
        demoType: 'condition',
        syntaxTitle: 'if (condition) { ... } else { ... }',
        exampleCode: 'int hp = 20;\nif (hp < 30) {\n    std::cout << "Heal!" << std::endl;\n} else {\n    std::cout << "Attack!" << std::endl;\n}',
        lineByLine: [
          { code: 'if (enemy_attack == "Fire")', explanation: 'Parentheses hold the true/false check.' },
          { code: '{ ... }', explanation: 'Curly braces group the commands inside the branch.' },
        ],
        knowledgeCheck: {
          question: 'What wraps the condition in a C++ if statement?',
          options: ['Parentheses ()', 'Square brackets []', 'Quotes ""'],
          correctIndex: 0,
          explanation: 'C++ requires parentheses around every if condition: if (x == 5).',
        },
        introduction: {
          whatIsIt:
            'C++ conditionals test boolean expressions inside if (...) and route execution into matching { ... } blocks.',
          whyUseIt:
            'Every interactive game decision—critical hits, shield counters, victory checks—depends on conditional branching.',
          whenUseful:
            'Whenever your C++ program must react differently to different inputs or game states.',
          analogy:
            'Think of if (...) like a guard checking a pass at a castle gate: if true, step inside { ... }; else, follow the side path.',
        },
        detailedExplanation: {
          steps: [
            '1. Always wrap the test inside parentheses: if (hp < 30).',
            '2. Use == to compare equality, != for not-equal, && for logical AND, and || for logical OR.',
            '3. Wrap the branch statements inside curly braces { ... }.',
            '4. Chain extra checks using else if (...) { ... } and finish with else { ... }.',
          ],
          keyTerms: [
            { term: 'Curly Braces { }', definition: 'Define the start and end of a C++ code block.' },
            { term: 'else if', definition: 'C++ keyword pair for testing additional conditions.' },
            { term: '&& / ||', definition: 'Logical AND / OR operators in C++.' },
          ],
          underTheHood:
            'The compiler turns if/else into fast conditional jump instructions so the CPU skips the unused branch completely.',
          commonMistakes: [
            'Putting a semicolon right after if (x == 5); { ... } — that ends the if immediately so the block always runs!',
            'Writing if (hp = 0) instead of if (hp == 0) — single = overwrites hp instead of comparing it!',
          ],
        },
        syntaxGuide: {
          syntaxPattern: 'if (cond1) {\n    ...\n} else if (cond2) {\n    ...\n} else {\n    ...\n}',
          symbolBreakdown: [
            { symbol: '( )', meaning: 'Mandatory parentheses around the condition.' },
            { symbol: '{ }', meaning: 'Code block delimiters.' },
            { symbol: '&&  ||', meaning: 'Logical AND and OR.' },
          ],
          pythonVsCppDiff: [
            'C++ writes else if; Python shortens it to elif.',
            'C++ relies on { } braces instead of indentation (though clean indentation is still great style!).',
          ],
          commonSyntaxErrors: [
            'error: expected "(" after "if" -> Wrap condition in parentheses.',
            'Accidental semicolon after if (...) creates silent logic bugs.',
          ],
        },
        workedExamples: [
          {
            tier: 'Beginner',
            title: 'Simple C++ if / else',
            code: '#include <iostream>\n\nint main() {\n    int hp = 25;\n    if (hp < 30) {\n        std::cout << "Heal!" << std::endl;\n    } else {\n        std::cout << "Strike!" << std::endl;\n    }\n    return 0;\n}',
            lineByLine: [
              { code: 'if (hp < 30)', explanation: 'Evaluates 25 < 30 -> true.' },
              { code: 'std::cout << "Heal!"', explanation: 'Runs inside the true block.' },
            ],
            expectedOutput: 'Heal!',
            howOutputIsProduced: 'hp < 30 is true, so the first block executes and else is skipped.',
          },
          {
            tier: 'Intermediate',
            title: 'Using else if and &&',
            code: '#include <iostream>\n\nint main() {\n    int energy = 2;\n    bool ready = true;\n    if (energy >= 3 && ready) {\n        std::cout << "Nova!" << std::endl;\n    } else if (energy >= 1) {\n        std::cout << "Strike!" << std::endl;\n    } else {\n        std::cout << "Recharge" << std::endl;\n    }\n    return 0;\n}',
            lineByLine: [
              { code: 'energy >= 3 && ready', explanation: 'False because energy is 2.' },
              { code: 'else if (energy >= 1)', explanation: 'True -> prints "Strike!".' },
            ],
            expectedOutput: 'Strike!',
            howOutputIsProduced: 'Checks each branch in order and picks the first true condition.',
          },
          {
            tier: 'Battle Practical',
            title: 'Water Shield Counter',
            code: '#include <iostream>\n#include <string>\n\nint main() {\n    std::string enemy_attack = "Fire";\n    if (enemy_attack == "Fire") {\n        std::cout << "Water Shield" << std::endl;\n    } else {\n        std::cout << "Stone Shield" << std::endl;\n    }\n    return 0;\n}',
            lineByLine: [
              { code: 'enemy_attack == "Fire"', explanation: 'Compares std::string against "Fire".' },
            ],
            expectedOutput: 'Water Shield',
            howOutputIsProduced: 'String comparison succeeds, printing "Water Shield".',
          },
        ],
        practice: {
          predictOutput: {
            prompt: 'What does this C++ code output?',
            code: '#include <iostream>\nint main() {\n    int n = 10;\n    if (n > 15) {\n        std::cout << "Big" << std::endl;\n    } else {\n        std::cout << "Small" << std::endl;\n    }\n    return 0;\n}',
            options: ['Small', 'Big', 'BigSmall'],
            correctIndex: 0,
            explanation: '10 > 15 is false, so the else branch prints Small.',
          },
          fillBlank: {
            prompt: 'Complete the C++ second condition using the proper two-word keyword.',
            templateBefore: '} ',
            templateAfter: ' (hp > 0) {',
            acceptedAnswers: ['else if'],
            hint: 'C++ writes two separate words (not elif).',
            explanation: 'C++ uses else if (...) for secondary conditional checks.',
          },
          findError: {
            prompt: 'Why will this C++ code NOT compile cleanly?',
            buggyCode: 'if hp == 0 {\n    std::cout << "Out" << std::endl;\n}',
            options: ['Missing parentheses around (hp == 0)', 'Missing colon :', 'std::cout needs int'],
            correctIndex: 0,
            explanation: 'C++ requires parentheses: if (hp == 0) { ... }.',
          },
          miniCoding: {
            prompt: 'Write an if/else checking int hp = 15;: if hp < 20 print "Danger", else print "Safe".',
            starterCode: '#include <iostream>\n\nint main() {\n    int hp = 15;\n    // Write if / else below\n    return 0;\n}\n',
            solutionCode: '#include <iostream>\n\nint main() {\n    int hp = 15;\n    if (hp < 20) {\n        std::cout << "Danger" << std::endl;\n    } else {\n        std::cout << "Safe" << std::endl;\n    }\n    return 0;\n}\n',
            expectedStdoutIncludes: ['Danger'],
            hint: 'Use if (hp < 20) { ... } else { ... }.',
          },
          knowledgeCheck: {
            question: 'What wraps the condition in a C++ if statement?',
            options: ['Parentheses ()', 'Square brackets []', 'Quotes ""'],
            correctIndex: 0,
            explanation: 'C++ requires parentheses around every if condition: if (x == 5).',
          },
        },
      },
    },
  },

  // =========================================================
  // LEVEL 6 — LOOPS (FOR / WHILE)
  // =========================================================
  {
    id: 'w1_loops',
    worldId: 1,
    regionOrder: 6,
    conceptId: 'loops',
    requiredConcepts: ['output', 'variables', 'datatypes', 'operators', 'conditions', 'loops'],
    regionName: 'Echoing Canopy',
    mapCoords: { x: 29, y: 24 },
    encounterType: 'miniboss',
    enemyName: 'Mini-Boss Thornclaw',
    enemyCreatureId: 'umbrafox',
    enemyLevel: 6,
    enemyMaxHp: 135,
    enemyAttack: 20,
    enemyIntent: 'Shadow Claws (20 dmg)',
    cardUsedId: 'card_fury_combo',
    objectiveTitle: 'Four-Hit Fury Combo!',
    objectiveDescription:
      'Thornclaw has thick armor! Use a loop to print "Attack!" exactly 4 times (one per line) to trigger a 4-hit combo!',
    rewardXp: 120,
    rewardCoins: 65,
    unlockCreatureId: 'umbrafox',
    unlockAchievementId: 'ach_loop_master',
    python: {
      starterCode: '# Use a for loop to print "Attack!" 4 times\nfor i in range(1):\n    print("Attack!")\n',
      solutionCode: 'for i in range(4):\n    print("Attack!")\n',
      expectedStdoutIncludes: ['Attack!'],
      expectedLineCount: 4,
      targetConceptPattern: '\\b(for|while)\\b',
      targetConceptName: 'for / while loop',
      efficiencyTip: 'Use for i in range(4): instead of repeating print("Attack!") 4 separate times!',
      fieldGuide: {
        conceptTitle: 'Loops — Repeating Actions',
        conceptTag: 'Level 6 · Loops',
        summary:
          'A loop repeats a block of code automatically so you don’t have to copy-paste lines 4 or 100 times.',
        analogy:
          'Think of range(4) like a battle drumbeat counting 0, 1, 2, 3—on every beat, your creature strikes!',
        demoType: 'loop',
        syntaxTitle: 'for i in range(4):\n    print("Attack!")',
        exampleCode: 'for i in range(4):\n    print("Attack!")',
        lineByLine: [
          { code: 'for i in range(4):', explanation: 'Repeats the indented block 4 times (i takes values 0, 1, 2, 3).' },
          { code: '    print("Attack!")', explanation: 'Runs once per iteration—4 attacks total!' },
        ],
        knowledgeCheck: {
          question: 'How many times does "for i in range(4):" repeat?',
          options: ['4 times', '3 times', '5 times'],
          correctIndex: 0,
          explanation: 'range(4) produces 0, 1, 2, 3—which is exactly 4 iterations.',
        },
        introduction: {
          whatIsIt:
            'A loop lets a program repeat an action multiple times—either a known number of times (for loop) or until a condition stops being true (while loop).',
          whyUseIt:
            'Imagine animating 60 frames per second, hitting an enemy 10 times, or checking 1,000 creatures in a bag. Loops replace tedious repetition with just 2 lines of clean code.',
          whenUseful:
            'Whenever you want to repeat an action N times, count through numbers, or keep going while a battle condition stays true.',
          analogy:
            'Think of training laps around a track: "Run 4 laps." You don’t write "Run lap" four times—you use one loop with count 4.',
        },
        detailedExplanation: {
          steps: [
            '1. A for loop with range(n) repeats exactly n times, counting i = 0, 1, ..., n - 1.',
            '2. Everything indented underneath the for header runs once on every pass ("iteration").',
            '3. You can use the loop variable i inside the body (like printing step numbers) or ignore it when you just want N repeats.',
            '4. A while loop repeats AS LONG AS its condition stays True: while hp > 0:. Always update something inside a while loop so it eventually ends!',
          ],
          keyTerms: [
            { term: 'Iteration', definition: 'One single pass through the body of a loop.' },
            { term: 'range(n)', definition: 'Generates whole numbers starting at 0 up to n - 1 (total of n numbers).' },
            { term: 'Infinite Loop', definition: 'A loop whose stopping condition never becomes False—program gets stuck!' },
          ],
          underTheHood:
            'On each pass, Python assigns the next number from range() to i, runs the indented block, and jumps back to the loop header until range() runs out of numbers.',
          commonMistakes: [
            'Thinking range(4) starts at 1 and ends at 4—it starts at 0 and stops BEFORE 4 (0, 1, 2, 3)!',
            'Forgetting to update the counter inside a while loop, causing an infinite loop.',
            'Forgetting the colon : or indentation under the for statement.',
          ],
        },
        syntaxGuide: {
          syntaxPattern: 'for i in range(4):\n    print("Attack!")\n\ncount = 3\nwhile count > 0:\n    print(count)\n    count -= 1',
          symbolBreakdown: [
            { symbol: 'range(4)', meaning: 'Produces 0, 1, 2, 3 (4 steps total).' },
            { symbol: 'range(1, 5)', meaning: 'Starts at 1 and stops before 5 -> 1, 2, 3, 4.' },
            { symbol: 'while cond:', meaning: 'Repeats as long as cond stays True.' },
          ],
          pythonVsCppDiff: [
            'Python writes for i in range(4):; C++ writes for (int i = 0; i < 4; i++) { ... }.',
            'Both languages support while loops for condition-based repetition.',
          ],
          commonSyntaxErrors: [
            'IndentationError -> Body of the loop must be indented.',
            'Timeout -> A while loop never reached its exit condition.',
          ],
        },
        workedExamples: [
          {
            tier: 'Beginner',
            title: 'Counting 0 to 2 with range(3)',
            code: 'for i in range(3):\n    print(i)',
            lineByLine: [
              { code: 'for i in range(3):', explanation: 'Sets i to 0, then 1, then 2.' },
              { code: '    print(i)', explanation: 'Prints the current value of i each turn.' },
            ],
            expectedOutput: '0\n1\n2',
            howOutputIsProduced: 'Three iterations print 0, 1, and 2 on separate lines.',
          },
          {
            tier: 'Intermediate',
            title: 'Summing Damage with a Loop (Accumulator)',
            code: 'total = 0\nfor hit in range(1, 4):\n    total += 15\nprint(total)',
            lineByLine: [
              { code: 'total = 0', explanation: 'Starts running total at 0 before the loop.' },
              { code: 'for hit in range(1, 4):', explanation: 'Runs 3 times (1, 2, 3).' },
              { code: '    total += 15', explanation: 'Adds 15 on each hit -> 15, 30, 45.' },
            ],
            expectedOutput: '45',
            howOutputIsProduced: 'Three iterations add 15 each time, leaving total at 45 after the loop finishes.',
          },
          {
            tier: 'Battle Practical',
            title: 'Four-Hit Fury Combo',
            code: 'for i in range(4):\n    print("Attack!")',
            lineByLine: [
              { code: 'for i in range(4):', explanation: 'Executes the body 4 times.' },
              { code: '    print("Attack!")', explanation: 'Unleashes 4 consecutive attacks.' },
            ],
            expectedOutput: 'Attack!\nAttack!\nAttack!\nAttack!',
            howOutputIsProduced: 'Prints Attack! once per iteration for 4 lines total.',
          },
        ],
        practice: {
          predictOutput: {
            prompt: 'What does this loop print?',
            code: 'for step in range(1, 4):\n    print(step * 10)',
            options: ['10\n20\n30', '10\n20\n30\n40', '0\n10\n20'],
            correctIndex: 0,
            explanation: 'range(1, 4) yields 1, 2, 3—never reaching the stop value 4.',
          },
          fillBlank: {
            prompt: 'Make this loop repeat exactly 5 times.',
            templateBefore: 'for i in ',
            templateAfter: '(5):',
            acceptedAnswers: ['range'],
            hint: 'Built-in Python number generator for loops.',
            explanation: 'range(5) generates 5 iterations (0, 1, 2, 3, 4).',
          },
          findError: {
            prompt: 'Why will this while loop run forever?',
            buggyCode: 'n = 3\nwhile n > 0:\n    print(n)',
            options: ['n never decreases inside the loop (missing n -= 1)', 'while needs range()', '3 > 0 is False'],
            correctIndex: 0,
            explanation: 'Without n -= 1 inside the loop, n stays 3 forever.',
          },
          miniCoding: {
            prompt: 'Use a for loop with range(3) to print "Spark!" 3 times.',
            starterCode: '# Write your loop below\n',
            solutionCode: 'for i in range(3):\n    print("Spark!")\n',
            expectedStdoutIncludes: ['Spark!'],
            hint: 'for i in range(3): then indent print("Spark!").',
          },
          knowledgeCheck: {
            question: 'How many times does "for i in range(4):" repeat?',
            options: ['4 times', '3 times', '5 times'],
            correctIndex: 0,
            explanation: 'range(4) produces 0, 1, 2, 3—which is exactly 4 iterations.',
          },
        },
      },
    },
    cpp: {
      starterCode:
        '#include <iostream>\n\nint main() {\n    // Use a for loop to print "Attack!" 4 times\n    for (int i = 0; i < 1; i++) {\n        std::cout << "Attack!" << std::endl;\n    }\n    return 0;\n}\n',
      solutionCode:
        '#include <iostream>\n\nint main() {\n    for (int i = 0; i < 4; i++) {\n        std::cout << "Attack!" << std::endl;\n    }\n    return 0;\n}\n',
      expectedStdoutIncludes: ['Attack!'],
      expectedLineCount: 4,
      targetConceptPattern: '\\b(for|while)\\s*\\(',
      targetConceptName: 'C++ for / while loop',
      efficiencyTip: 'Use for (int i = 0; i < 4; i++) instead of duplicating std::cout four times!',
      fieldGuide: {
        conceptTitle: 'Loops in C++',
        conceptTag: 'Level 6 · C++ Loops',
        summary:
          'A C++ for loop packs three controls inside parentheses separated by semicolons: start (int i = 0;), keep-going test (i < 4;), and step (i++).',
        analogy:
          'Think of a lap counter: start at lap 0, keep running while lap < 4, and add 1 to lap after every hit!',
        demoType: 'loop',
        syntaxTitle: 'for (int i = 0; i < 4; i++) { ... }',
        exampleCode: 'for (int i = 0; i < 4; i++) {\n    std::cout << "Attack!" << std::endl;\n}',
        lineByLine: [
          { code: 'int i = 0;', explanation: 'Initialization: runs once at the start.' },
          { code: 'i < 4;', explanation: 'Condition: runs the body while true (0, 1, 2, 3).' },
          { code: 'i++', explanation: 'Update: adds 1 to i after each iteration.' },
        ],
        knowledgeCheck: {
          question: 'In "for (int i = 0; i < 4; i++)", what does i++ do?',
          options: ['Adds 1 to i after each loop pass', 'Stops the loop immediately', 'Prints i'],
          correctIndex: 0,
          explanation: 'i++ increments the counter variable i by 1 each iteration.',
        },
        introduction: {
          whatIsIt:
            'C++ loops (for and while) repeat a block of statements inside { ... } until a condition becomes false.',
          whyUseIt:
            'Loops let C++ perform thousands of battle calculations, combo strikes, or searches cleanly in milliseconds.',
          whenUseful:
            'Whenever an action repeats N times or continues until HP reaches 0.',
          analogy:
            'The three parts inside for (start; check; step) work like an automatic turnstile counting riders from 0 up to 3.',
        },
        detailedExplanation: {
          steps: [
            '1. Initialization (int i = 0;) runs once before the loop starts.',
            '2. Condition (i < 4;) is checked BEFORE each pass. If true, the { ... } body runs.',
            '3. Update (i++) runs AFTER the body finishes, then C++ jumps back to step 2.',
            '4. A while (cond) { ... } loop checks only a condition—great when you don’t know the exact step count upfront.',
          ],
          keyTerms: [
            { term: 'Loop Counter (i)', definition: 'An integer variable tracking which repetition you are on.' },
            { term: 'i++', definition: 'Post-increment operator adding 1 to i.' },
            { term: 'Off-by-one error', definition: 'Writing i <= 4 instead of i < 4 when starting from 0, running 5 times instead of 4!' },
          ],
          underTheHood:
            'The compiler turns for (...) into a counter register check and backward jump instruction—executing millions of iterations per second.',
          commonMistakes: [
            'Using commas instead of semicolons inside for (int i = 0; i < 4; i++).',
            'Putting a semicolon right after for (...) { ... } before the opening brace.',
            'Off-by-one: starting at 0 with <= 4 runs 5 times (0, 1, 2, 3, 4)!',
          ],
        },
        syntaxGuide: {
          syntaxPattern: 'for (int i = 0; i < N; i++) {\n    // repeats N times\n}\nwhile (cond) {\n    // repeats while cond is true\n}',
          symbolBreakdown: [
            { symbol: '; inside for', meaning: 'Separates init ; condition ; update (no semicolon after update).' },
            { symbol: 'i < N', meaning: 'Repeats N times when starting at 0.' },
          ],
          pythonVsCppDiff: [
            'C++ for loops explicitly write start, condition, and step; Python uses range(N).',
            'C++ uses { } braces to bound the loop body.',
          ],
          commonSyntaxErrors: [
            'error: expected ";" in "for" statement specifier -> Use ; between the 3 clauses.',
          ],
        },
        workedExamples: [
          {
            tier: 'Beginner',
            title: 'Printing Numbers 0, 1, 2',
            code: '#include <iostream>\n\nint main() {\n    for (int i = 0; i < 3; i++) {\n        std::cout << i << std::endl;\n    }\n    return 0;\n}',
            lineByLine: [
              { code: 'int i = 0; i < 3; i++', explanation: 'Iterates with i = 0, 1, 2.' },
            ],
            expectedOutput: '0\n1\n2',
            howOutputIsProduced: 'Prints i once per iteration and stops when i hits 3.',
          },
          {
            tier: 'Intermediate',
            title: 'Accumulating Combo Damage',
            code: '#include <iostream>\n\nint main() {\n    int total = 0;\n    for (int i = 0; i < 3; i++) {\n        total += 15;\n    }\n    std::cout << total << std::endl;\n    return 0;\n}',
            lineByLine: [
              { code: 'total += 15;', explanation: 'Adds 15 on each of the 3 passes.' },
            ],
            expectedOutput: '45',
            howOutputIsProduced: 'Three additions yield 45.',
          },
          {
            tier: 'Battle Practical',
            title: 'Four-Hit Fury Combo',
            code: '#include <iostream>\n\nint main() {\n    for (int i = 0; i < 4; i++) {\n        std::cout << "Attack!" << std::endl;\n    }\n    return 0;\n}',
            lineByLine: [
              { code: 'i < 4', explanation: 'Runs for i = 0, 1, 2, 3 (4 strikes).' },
            ],
            expectedOutput: 'Attack!\nAttack!\nAttack!\nAttack!',
            howOutputIsProduced: 'Outputs Attack! four times on four lines.',
          },
        ],
        practice: {
          predictOutput: {
            prompt: 'How many lines does this C++ loop print?',
            code: 'for (int i = 0; i <= 3; i++) {\n    std::cout << i << std::endl;\n}',
            options: ['4 lines (0, 1, 2, 3)', '3 lines (0, 1, 2)', '3 lines (1, 2, 3)'],
            correctIndex: 0,
            explanation: 'Starting at 0 with <= 3 includes 0, 1, 2, and 3—that’s 4 iterations!',
          },
          fillBlank: {
            prompt: 'Complete the condition so the loop runs exactly 4 times starting from int i = 0.',
            templateBefore: 'for (int i = 0; i ',
            templateAfter: ' 4; i++)',
            acceptedAnswers: ['<'],
            hint: 'Strictly less than 4 runs 0, 1, 2, 3.',
            explanation: 'i < 4 gives 4 iterations when starting at 0.',
          },
          findError: {
            prompt: 'Spot the off-by-one or syntax mistake in this for loop:',
            buggyCode: 'for (int i = 0, i < 3, i++) {\n    std::cout << i << std::endl;\n}',
            options: ['Clauses inside for (...) must be separated by semicolons ; not commas', 'i must start at 1', 'std::cout cannot run inside for'],
            correctIndex: 0,
            explanation: 'C++ requires semicolons: for (int i = 0; i < 3; i++).',
          },
          miniCoding: {
            prompt: 'Use a C++ for loop to print "Spark!" 3 times.',
            starterCode: '#include <iostream>\n\nint main() {\n    // Write your for loop below\n    return 0;\n}\n',
            solutionCode: '#include <iostream>\n\nint main() {\n    for (int i = 0; i < 3; i++) {\n        std::cout << "Spark!" << std::endl;\n    }\n    return 0;\n}\n',
            expectedStdoutIncludes: ['Spark!'],
            hint: 'for (int i = 0; i < 3; i++) { std::cout << "Spark!" << std::endl; }',
          },
          knowledgeCheck: {
            question: 'In "for (int i = 0; i < 4; i++)", what does i++ do?',
            options: ['Adds 1 to i after each loop pass', 'Stops the loop immediately', 'Prints i'],
            correctIndex: 0,
            explanation: 'i++ increments the counter variable i by 1 each iteration.',
          },
        },
      },
    },
  },

  // =========================================================
  // LEVEL 7 — COLLECTIONS (LISTS/VECTORS & DICTS/MAPS)
  // =========================================================
  {
    id: 'w1_collections',
    worldId: 1,
    regionOrder: 7,
    conceptId: 'collections',
    requiredConcepts: ['output', 'variables', 'datatypes', 'operators', 'conditions', 'loops', 'collections'],
    regionName: "Traveler's Camp",
    mapCoords: { x: 24, y: 69 },
    encounterType: 'trainer',
    enemyName: 'Quartermaster Rowan',
    enemyCreatureId: 'frostpuff',
    enemyLevel: 7,
    enemyMaxHp: 130,
    enemyAttack: 20,
    enemyIntent: 'Frost Flurry (20 dmg)',
    cardUsedId: 'card_field_potion',
    objectiveTitle: 'Inventory Bag & Creature Stats',
    objectiveDescription:
      'Use .pop() on bag = ["Potion", "Elixir", "SmokeBomb"] to remove the last item, then look up "Elixir" in stats and print its healing power 45!',
    rewardXp: 110,
    rewardCoins: 55,
    unlockCreatureId: 'frostpuff',
    python: {
      starterCode:
        'bag = ["Potion", "Elixir", "SmokeBomb"]\nstats = {"Potion": 30, "Elixir": 45}\n\n# 1. Remove the last item with bag.pop()\nitem = bag.pop()\n# 2. Look up "Elixir" in stats and print 45\nheal_amount = stats["Potion"]\nprint(heal_amount)\n',
      solutionCode:
        'bag = ["Potion", "Elixir", "SmokeBomb"]\nstats = {"Potion": 30, "Elixir": 45}\nitem = bag.pop()\nheal_amount = stats["Elixir"]\nprint(heal_amount)\n',
      harnessCode: `
if len(bag) != 2 or heal_amount != 45:
    print("__CQ_HARNESS__:FAIL:Pop the last item from bag and look up 'Elixir' (45) from stats.")
else:
    print("__CQ_HARNESS__:PASS")
`,
      expectedStdoutIncludes: ['45'],
      targetConceptPattern: '\\.pop\\s*\\(|stats\\[',
      targetConceptName: 'list .pop() and dictionary lookup',
      efficiencyTip: 'Combine bag.pop() with stats["Elixir"] dictionary lookup for clean inventory management.',
      fieldGuide: {
        conceptTitle: 'Lists & Dictionaries',
        conceptTag: 'Level 7 · Collections',
        summary:
          'Lists store ordered sequences of items (like an adventure backpack), while Dictionaries store key-to-value pairs (like an item stat index)!',
        analogy:
          'A list is a row of numbered pockets starting at pocket 0; a dictionary is a magic glossary where looking up "Elixir" gives 45 immediately.',
        demoType: 'collection',
        syntaxTitle: 'bag.pop()  |  stats["Elixir"]',
        exampleCode: 'bag = ["Potion", "Elixir"]\nstats = {"Potion": 30, "Elixir": 45}\nprint(stats["Elixir"])',
        lineByLine: [
          { code: 'bag = [...]', explanation: 'Square brackets [ ] create an ordered list.' },
          { code: 'bag.pop()', explanation: 'Removes and returns the last item from the list.' },
          { code: 'stats["Elixir"]', explanation: 'Looks up the key "Elixir" inside curly-brace dictionary { }.' },
        ],
        knowledgeCheck: {
          question: 'What does bag.pop() do on ["Potion", "Elixir", "SmokeBomb"]?',
          options: ['Removes and returns "SmokeBomb"', 'Adds a new item', 'Deletes the entire list'],
          correctIndex: 0,
          explanation: '.pop() removes and returns the last item from a Python list.',
        },
        introduction: {
          whatIsIt:
            'Collections let one variable hold many items cleanly. Python’s two workhorses are Lists (ordered items accessed by index 0, 1, 2) and Dictionaries (labeled key-value pairs).',
          whyUseIt:
            'Imagine having 50 creatures in your storage box—you wouldn’t create creature1, creature2, ..., creature50! One list holds all 50 cleanly.',
          whenUseful:
            'Use a List when order matters (party team, action deck, inventory). Use a Dictionary when looking up values by a name or key (item stats, creature types).',
          analogy:
            'A List is a train of numbered cars [0, 1, 2]. A Dictionary is a locker room where each locker has a word label like "Elixir".',
        },
        detailedExplanation: {
          steps: [
            '1. Lists use square brackets: bag = ["Potion", "Elixir"]. The first element is ALWAYS at index 0 (bag[0] == "Potion").',
            '2. Use bag.append("Herb") to add to the end, and bag.pop() to remove and return the last item.',
            '3. Dictionaries use curly braces with colons: stats = {"Potion": 30, "Elixir": 45}.',
            '4. Look up or add dictionary entries with square brackets: stats["Elixir"] returns 45.',
            '5. Combine collections with loops: for item in bag: visits every item automatically!',
          ],
          keyTerms: [
            { term: 'Zero-based Indexing', definition: 'The first item of a list is at position [0], second at [1], etc.' },
            { term: 'Key-Value Pair', definition: 'A label ("Elixir") mapped to its value (45) inside a dictionary.' },
            { term: 'len(collection)', definition: 'Built-in function returning how many items are stored.' },
          ],
          underTheHood:
            'Lists store item references side-by-side so reading bag[i] is instant O(1). Dictionaries use a hash table so looking up stats["Elixir"] is also instant O(1)!',
          commonMistakes: [
            'IndexError: accessing bag[3] when a 3-item list only has indices 0, 1, 2.',
            'KeyError: looking up stats["Elixer"] with a typo—keys must match exactly.',
          ],
        },
        syntaxGuide: {
          syntaxPattern: 'items = ["A", "B"]\nitems.append("C")\nlast = items.pop()\n\nprices = {"A": 10, "B": 25}\nprint(prices["B"])',
          symbolBreakdown: [
            { symbol: '[ ]', meaning: 'Creates a list OR accesses an index/key.' },
            { symbol: '{ key: val }', meaning: 'Creates a dictionary mapping keys to values.' },
          ],
          pythonVsCppDiff: [
            'Python lists can hold mixed types effortlessly; C++ std::vector<T> specifies one element type (like std::vector<std::string>).',
            'Python dictionaries { } match C++ std::map<Key, Value> or std::unordered_map.',
          ],
          commonSyntaxErrors: [
            'IndexError: list index out of range -> Checked an index >= len(list).',
            'KeyError -> Requested a dictionary key that does not exist.',
          ],
        },
        workedExamples: [
          {
            tier: 'Beginner',
            title: 'Indexing and Appending to a List',
            code: 'team = ["Pyrokit", "Bubblix"]\nteam.append("Voltling")\nprint(team[0])\nprint(len(team))',
            lineByLine: [
              { code: 'team.append("Voltling")', explanation: 'Adds Voltling to the end.' },
              { code: 'team[0]', explanation: 'Index 0 is the first item: "Pyrokit".' },
              { code: 'len(team)', explanation: 'Returns 3.' },
            ],
            expectedOutput: 'Pyrokit\n3',
            howOutputIsProduced: 'Lists start at index 0 and grow dynamically with .append().',
          },
          {
            tier: 'Intermediate',
            title: 'Looping Over a List & Checking a Dictionary',
            code: 'party = ["Pyrokit", "Pebblor"]\npowers = {"Pyrokit": 24, "Pebblor": 19}\ntotal = 0\nfor name in party:\n    total += powers[name]\nprint(total)',
            lineByLine: [
              { code: 'for name in party:', explanation: 'Visits "Pyrokit", then "Pebblor".' },
              { code: 'total += powers[name]', explanation: 'Looks up each creature’s power and sums them (24 + 19).' },
            ],
            expectedOutput: '43',
            howOutputIsProduced: 'Loop + dictionary lookup cleanly totals the squad power to 43.',
          },
          {
            tier: 'Battle Practical',
            title: 'Drawing an Elixir From the Bag',
            code: 'bag = ["Potion", "Elixir", "SmokeBomb"]\nstats = {"Potion": 30, "Elixir": 45}\nbag.pop()\nprint(stats["Elixir"])',
            lineByLine: [
              { code: 'bag.pop()', explanation: 'Removes "SmokeBomb" from the end.' },
              { code: 'stats["Elixir"]', explanation: 'Retrieves 45.' },
            ],
            expectedOutput: '45',
            howOutputIsProduced: 'Prints 45 from the stats dictionary.',
          },
        ],
        practice: {
          predictOutput: {
            prompt: 'What does this code print?',
            code: 'nums = [10, 20, 30]\nnums.pop()\nprint(nums[1])',
            options: ['20', '30', '10'],
            correctIndex: 0,
            explanation: 'nums.pop() removes 30; nums[1] is the second element, 20.',
          },
          fillBlank: {
            prompt: 'Look up "Fire" in the dictionary boosts = {"Fire": 25, "Ice": 20}.',
            templateBefore: 'print(boosts[',
            templateAfter: '])',
            acceptedAnswers: ['"Fire"', "'Fire'"],
            hint: 'Wrap the dictionary key in quotes.',
            explanation: 'boosts["Fire"] retrieves 25.',
          },
          findError: {
            prompt: 'Why does this code cause an IndexError?',
            buggyCode: 'cards = ["Strike", "Guard"]\nprint(cards[2])',
            options: ['A 2-item list only has indices 0 and 1', 'Strings cannot go in lists', 'print needs f-string'],
            correctIndex: 0,
            explanation: 'Indexing starts at 0, so the valid indices for 2 items are 0 and 1.',
          },
          miniCoding: {
            prompt: 'Create scores = [12, 18, 25], add 30 with .append(30), and print scores[-1].',
            starterCode: 'scores = [12, 18, 25]\n# Append 30 and print the last item\n',
            solutionCode: 'scores = [12, 18, 25]\nscores.append(30)\nprint(scores[-1])\n',
            expectedStdoutIncludes: ['30'],
            hint: 'Use scores.append(30) then print(scores[-1]).',
          },
          knowledgeCheck: {
            question: 'What does bag.pop() do on ["Potion", "Elixir", "SmokeBomb"]?',
            options: ['Removes and returns "SmokeBomb"', 'Adds a new item', 'Deletes the entire list'],
            correctIndex: 0,
            explanation: '.pop() removes and returns the last item from a Python list.',
          },
        },
      },
    },
    cpp: {
      starterCode:
        '#include <iostream>\n#include <vector>\n#include <map>\n#include <string>\n\nint main() {\n    std::vector<std::string> bag = {"Potion", "Elixir", "SmokeBomb"};\n    std::map<std::string, int> stats = {{"Potion", 30}, {"Elixir", 45}};\n\n    bag.pop_back();\n    int heal_amount = stats["Potion"];\n    std::cout << heal_amount << std::endl;\n    return 0;\n}\n',
      solutionCode:
        '#include <iostream>\n#include <vector>\n#include <map>\n#include <string>\n\nint main() {\n    std::vector<std::string> bag = {"Potion", "Elixir", "SmokeBomb"};\n    std::map<std::string, int> stats = {{"Potion", 30}, {"Elixir", 45}};\n    bag.pop_back();\n    int heal_amount = stats["Elixir"];\n    std::cout << heal_amount << std::endl;\n    return 0;\n}\n',
      expectedStdoutIncludes: ['45'],
      targetConceptPattern: 'pop_back|stats\\[',
      targetConceptName: 'std::vector and std::map lookup',
      efficiencyTip: 'Use bag.pop_back() and stats["Elixir"] from <vector> and <map>.',
      fieldGuide: {
        conceptTitle: 'Vectors & Maps in C++',
        conceptTag: 'Level 7 · C++ STL Collections',
        summary:
          'In C++, std::vector is a resizable array (with push_back and pop_back), and std::map stores key-value pairs cleanly.',
        analogy:
          'std::vector is a stretchable belt pouch; std::map is an alphabetical spellbook index.',
        demoType: 'collection',
        syntaxTitle: 'bag.pop_back();  stats["Elixir"];',
        exampleCode: 'std::vector<std::string> bag = {"Potion", "Elixir"};\nbag.pop_back();',
        lineByLine: [
          { code: 'std::vector<std::string>', explanation: 'Resizable list storing strings.' },
          { code: 'bag.pop_back();', explanation: 'Removes the last element (returns void).' },
          { code: 'stats["Elixir"]', explanation: 'Looks up the integer value for "Elixir".' },
        ],
        knowledgeCheck: {
          question: 'Which std::vector method removes the last item?',
          options: ['pop_back()', 'remove_end()', 'delete()'],
          correctIndex: 0,
          explanation: 'std::vector uses push_back() to add and pop_back() to remove from the back.',
        },
        introduction: {
          whatIsIt:
            'C++ Standard Template Library (STL) containers hold groups of typed data efficiently. std::vector<T> stores ordered sequences; std::map<K, V> maps keys to values.',
          whyUseIt:
            'Plain C arrays have fixed sizes, whereas std::vector grows and shrinks automatically during battle!',
          whenUseful:
            'Use std::vector for squads, scores, and action decks; use std::map for item stats, frequency tables, and graph neighbors.',
          analogy:
            'std::vector is an accordion folder that expands when you call push_back(); std::map is a sorted dictionary.',
        },
        detailedExplanation: {
          steps: [
            '1. Include <vector> for std::vector<Type> name = {...};.',
            '2. Access items starting at index 0: bag[0], or safely check length with bag.size().',
            '3. Add to the end with push_back(val); remove the last item with pop_back();.',
            '4. Include <map> for std::map<KeyType, ValueType> and look up values via stats["Elixir"].',
          ],
          keyTerms: [
            { term: 'std::vector<T>', definition: 'Dynamic contiguous array storing elements of type T.' },
            { term: 'push_back / pop_back', definition: 'Add or remove at the end of a vector in O(1) amortized time.' },
            { term: 'std::map<K, V>', definition: 'Sorted associative container mapping keys K to values V.' },
          ],
          underTheHood:
            'std::vector keeps elements contiguous in memory for blazing CPU cache speed; std::map keeps keys sorted in a balanced red-black tree.',
          commonMistakes: [
            'Forgetting #include <vector> or #include <map>.',
            'Trying to assign int x = bag.pop_back(); — in C++, pop_back() returns void! Read bag.back() first, then pop_back().',
          ],
        },
        syntaxGuide: {
          syntaxPattern: 'std::vector<int> v = {10, 20};\nv.push_back(30);\nv.pop_back();\nstd::map<std::string, int> m = {{"HP", 50}};',
          symbolBreakdown: [
            { symbol: '<T>', meaning: 'Template angle brackets specifying the element type.' },
            { symbol: '.size()', meaning: 'Returns number of elements in the container.' },
          ],
          pythonVsCppDiff: [
            'Python .pop() returns the removed item; C++ .pop_back() returns nothing (use .back() first if you need the value).',
            'C++ containers require specifying element types in angle brackets < >.',
          ],
          commonSyntaxErrors: [
            'error: cannot initialize a variable of type "string" with rvalue of type "void" -> Read .back() before calling .pop_back().',
          ],
        },
        workedExamples: [
          {
            tier: 'Beginner',
            title: 'Adding & Reading Elements in std::vector',
            code: '#include <iostream>\n#include <vector>\n\nint main() {\n    std::vector<int> nums = {10, 20};\n    nums.push_back(30);\n    std::cout << nums[0] << " " << nums.back() << std::endl;\n    return 0;\n}',
            lineByLine: [
              { code: 'nums.push_back(30);', explanation: 'Appends 30 -> {10, 20, 30}.' },
              { code: 'nums.back()', explanation: 'Reads the last element (30).' },
            ],
            expectedOutput: '10 30',
            howOutputIsProduced: 'nums[0] is 10 and nums.back() is 30.',
          },
          {
            tier: 'Intermediate',
            title: 'Summing Vector Values with a Range-Based For Loop',
            code: '#include <iostream>\n#include <vector>\n\nint main() {\n    std::vector<int> party = {24, 19, 30};\n    int total = 0;\n    for (int p : party) {\n        total += p;\n    }\n    std::cout << total << std::endl;\n    return 0;\n}',
            lineByLine: [
              { code: 'for (int p : party)', explanation: 'Range-based loop visits each element in party cleanly.' },
            ],
            expectedOutput: '73',
            howOutputIsProduced: '24 + 19 + 30 totals 73.',
          },
          {
            tier: 'Battle Practical',
            title: 'Popping & Looking Up Elixir Healing',
            code: '#include <iostream>\n#include <vector>\n#include <map>\n#include <string>\n\nint main() {\n    std::vector<std::string> bag = {"Potion", "Elixir", "SmokeBomb"};\n    std::map<std::string, int> stats = {{"Potion", 30}, {"Elixir", 45}};\n    bag.pop_back();\n    std::cout << stats["Elixir"] << std::endl;\n    return 0;\n}',
            lineByLine: [
              { code: 'bag.pop_back();', explanation: 'Drops "SmokeBomb".' },
              { code: 'stats["Elixir"]', explanation: 'Fetches 45.' },
            ],
            expectedOutput: '45',
            howOutputIsProduced: 'Prints 45 from the map.',
          },
        ],
        practice: {
          predictOutput: {
            prompt: 'What does this C++ code print?',
            code: '#include <iostream>\n#include <vector>\nint main() {\n    std::vector<int> v = {5, 10, 15};\n    v.pop_back();\n    std::cout << v.back() << std::endl;\n    return 0;\n}',
            options: ['10', '15', '5'],
            correctIndex: 0,
            explanation: 'pop_back() removes 15, leaving 10 as the new back element.',
          },
          fillBlank: {
            prompt: 'Add 50 to the end of std::vector<int> scores.',
            templateBefore: 'scores.',
            templateAfter: '(50);',
            acceptedAnswers: ['push_back'],
            hint: 'Method name ending in _back.',
            explanation: 'push_back(50) appends 50 to the vector.',
          },
          findError: {
            prompt: 'Why will this C++ line fail to compile?',
            buggyCode: 'std::string last = bag.pop_back();',
            options: ['pop_back() returns void, not the removed string', 'bag needs square brackets', 'std::string is too short'],
            correctIndex: 0,
            explanation: 'Call bag.back() to read the item, then bag.pop_back(); on its own line.',
          },
          miniCoding: {
            prompt: 'Create std::vector<int> nums = {10, 20};, call nums.push_back(30);, and print nums.back().',
            starterCode: '#include <iostream>\n#include <vector>\n\nint main() {\n    std::vector<int> nums = {10, 20};\n    // push_back 30 and print nums.back()\n    return 0;\n}\n',
            solutionCode: '#include <iostream>\n#include <vector>\n\nint main() {\n    std::vector<int> nums = {10, 20};\n    nums.push_back(30);\n    std::cout << nums.back() << std::endl;\n    return 0;\n}\n',
            expectedStdoutIncludes: ['30'],
            hint: 'Add nums.push_back(30); then std::cout << nums.back() << std::endl;.',
          },
          knowledgeCheck: {
            question: 'Which std::vector method removes the last item?',
            options: ['pop_back()', 'remove_end()', 'delete()'],
            correctIndex: 0,
            explanation: 'std::vector uses push_back() to add and pop_back() to remove from the back.',
          },
        },
      },
    },
  },

  // =========================================================
  // LEVEL 8 — REUSABLE FUNCTIONS (WORLD 1 FINALE)
  // =========================================================
  {
    id: 'w1_functions',
    worldId: 1,
    regionOrder: 8,
    conceptId: 'functions',
    requiredConcepts: ['output', 'variables', 'datatypes', 'operators', 'conditions', 'loops', 'collections', 'functions'],
    regionName: 'Elder Hollow',
    mapCoords: { x: 35, y: 54 },
    encounterType: 'boss',
    enemyName: 'Boss Bramblewyrm',
    enemyCreatureId: 'bramblewyrm',
    enemyLevel: 8,
    enemyMaxHp: 170,
    enemyAttack: 24,
    enemyIntent: 'Elder Vine Crush (24 dmg)',
    cardUsedId: 'card_signature_drain',
    objectiveTitle: 'Forge Your Signature Function',
    objectiveDescription:
      'Define mega_drain(enemy_hp) (Python) or int megaDrain(int enemyHp) (C++) that returns enemy_hp - 30, then test it on 100 to output 70!',
    rewardXp: 160,
    rewardCoins: 95,
    unlockCardId: 'card_signature_drain',
    unlockCreatureId: 'solawing',
    unlockAchievementId: 'ach_function_creator',
    python: {
      starterCode:
        '# Define mega_drain(enemy_hp) returning enemy_hp - 30\ndef mega_drain(enemy_hp):\n    return enemy_hp\n\nprint(mega_drain(100))\n',
      solutionCode:
        'def mega_drain(enemy_hp):\n    return enemy_hp - 30\n\nprint(mega_drain(100))\n',
      harnessCode: `
if "mega_drain" not in globals() or not callable(mega_drain):
    print("__CQ_HARNESS__:FAIL:Define a function named mega_drain(enemy_hp).")
elif mega_drain(100) != 70 or mega_drain(50) != 20:
    print("__CQ_HARNESS__:FAIL:mega_drain(enemy_hp) should return enemy_hp - 30 for any input.")
else:
    print("__CQ_HARNESS__:PASS")
`,
      expectedStdoutIncludes: ['70'],
      targetConceptPattern: 'def\\s+mega_drain\\s*\\(',
      targetConceptName: 'reusable function with return value',
      efficiencyTip: 'Use def mega_drain(enemy_hp): with a clean return statement.',
      fieldGuide: {
        conceptTitle: 'Functions — Signature Abilities',
        conceptTag: 'Level 8 · Functions',
        summary:
          'A function packages reusable code under a clear name. Give it inputs (parameters) and get an answer back using return!',
        analogy:
          'A function is like forging a signature spell scroll: write the formula once, then cast mega_drain(100) or mega_drain(50) anytime!',
        demoType: 'function',
        syntaxTitle: 'def mega_drain(enemy_hp):\n    return enemy_hp - 30',
        exampleCode: 'def boost(power):\n    return power + 15\n\nprint(boost(40))  # 55',
        lineByLine: [
          { code: 'def mega_drain(enemy_hp):', explanation: 'Defines a function accepting enemy_hp as input.' },
          { code: '    return enemy_hp - 30', explanation: 'Hands back the computed result to whoever called it.' },
        ],
        knowledgeCheck: {
          question: 'Which keyword sends a computed value back from a function?',
          options: ['return', 'send', 'output'],
          correctIndex: 0,
          explanation: 'return hands the computed value back to the caller so it can be stored or printed.',
        },
        introduction: {
          whatIsIt:
            'A function is a named, reusable mini-program that accepts inputs (parameters), performs steps, and optionally hands back a result using return.',
          whyUseIt:
            'Without functions, huge games would become a giant unreadable mess of duplicated code. Functions let you write logic once, test it once, and reuse it everywhere.',
          whenUseful:
            'Whenever a calculation or skill happens more than once—damage formulas, healing, sorting, or battle AI.',
          analogy:
            'Think of a potion brewer machine: drop ingredients into the funnel (parameters), press the lever (call the function), and collect the finished potion from the spout (return value).',
        },
        detailedExplanation: {
          steps: [
            '1. Define a function with def name(param1, param2): followed by an indented body.',
            '2. Defining a function does NOT run it yet—it teaches Python the recipe! You run it by calling name(arg1, arg2).',
            '3. Use return value to send an answer back to the caller. Once return runs, the function finishes immediately.',
            '4. Prefer return over print inside calculation functions so callers can reuse the returned number in math or tests!',
          ],
          keyTerms: [
            { term: 'Parameter', definition: 'The input variable name listed inside the function parentheses.' },
            { term: 'Argument', definition: 'The actual value passed when calling the function (e.g., 100).' },
            { term: 'Return Value', definition: 'The result sent back by the return keyword.' },
          ],
          underTheHood:
            'When you call a function, Python pauses the current line, creates a temporary local workspace for the function’s parameters, computes until return, and hands the result back.',
          commonMistakes: [
            'Calling print() instead of return inside the function—if a function only prints, mega_drain(100) + 10 crashes because None + 10 fails!',
            'Defining a function and forgetting to actually call it with parentheses ().',
          ],
        },
        syntaxGuide: {
          syntaxPattern: 'def calc_hit(atk, bonus):\n    return atk + bonus\n\nresult = calc_hit(30, 10)\nprint(result)',
          symbolBreakdown: [
            { symbol: 'def', meaning: 'Keyword that starts a Python function definition.' },
            { symbol: '(params):', meaning: 'Comma-separated inputs inside parentheses, ending with colon.' },
            { symbol: 'return', meaning: 'Exits the function and delivers the output value.' },
          ],
          pythonVsCppDiff: [
            'Python uses def func(x): without stating types; C++ declares both return type and parameter types: int func(int x).',
          ],
          commonSyntaxErrors: [
            'TypeError: unsupported operand type(s) for +: "NoneType" and "int" -> Your function forgot return!',
          ],
        },
        workedExamples: [
          {
            tier: 'Beginner',
            title: 'A Function That Doubles Power',
            code: 'def double_power(p):\n    return p * 2\n\nprint(double_power(15))',
            lineByLine: [
              { code: 'def double_power(p):', explanation: 'Takes one parameter p.' },
              { code: '    return p * 2', explanation: 'Returns twice p.' },
              { code: 'print(double_power(15))', explanation: 'Calls with 15 -> gets 30 -> prints 30.' },
            ],
            expectedOutput: '30',
            howOutputIsProduced: 'p becomes 15, returns 30, and print outputs 30.',
          },
          {
            tier: 'Intermediate',
            title: 'Two Parameters & Reusing the Result',
            code: 'def net_damage(raw, shield):\n    return max(0, raw - shield)\n\ndmg1 = net_damage(40, 15)\ndmg2 = net_damage(10, 25)\nprint(dmg1 + dmg2)',
            lineByLine: [
              { code: 'max(0, raw - shield)', explanation: 'Prevents negative damage.' },
              { code: 'dmg1 + dmg2', explanation: '25 + 0 = 25—only possible because net_damage returned numbers!' },
            ],
            expectedOutput: '25',
            howOutputIsProduced: 'Reuses the same function twice with different arguments.',
          },
          {
            tier: 'Battle Practical',
            title: 'Signature Drain Boss Strike',
            code: 'def mega_drain(enemy_hp):\n    return enemy_hp - 30\n\nprint(mega_drain(100))',
            lineByLine: [
              { code: 'return enemy_hp - 30', explanation: 'Subtracts 30 from whatever HP is passed in.' },
            ],
            expectedOutput: '70',
            howOutputIsProduced: 'Calling mega_drain(100) returns 70.',
          },
        ],
        practice: {
          predictOutput: {
            prompt: 'What does this Python snippet print?',
            code: 'def add_five(n):\n    return n + 5\n\nprint(add_five(add_five(10)))',
            options: ['20', '15', '10'],
            correctIndex: 0,
            explanation: 'Inner add_five(10) returns 15, then outer add_five(15) returns 20!',
          },
          fillBlank: {
            prompt: 'Send the result x * 3 back from the function.',
            templateBefore: 'def triple(x):\n    ',
            templateAfter: ' x * 3',
            acceptedAnswers: ['return'],
            hint: '6-letter Python keyword that delivers a function’s output.',
            explanation: 'return x * 3 sends the calculated value back to the caller.',
          },
          findError: {
            prompt: 'Why does print(boost(10) + 5) crash with TypeError?',
            buggyCode: 'def boost(x):\n    print(x * 2)\nprint(boost(10) + 5)',
            options: ['boost printed instead of returning a value (returns None)', 'x * 2 is invalid', 'Cannot pass 10'],
            correctIndex: 0,
            explanation: 'Functions that compute values should use return, not only print.',
          },
          miniCoding: {
            prompt: 'Define def heal_amt(base): returning base + 20, then print heal_amt(30) -> 50.',
            starterCode: '# Define heal_amt(base) below\n',
            solutionCode: 'def heal_amt(base):\n    return base + 20\n\nprint(heal_amt(30))\n',
            expectedStdoutIncludes: ['50'],
            harnessCode: 'if heal_amt(10) != 30: print("__CQ_HARNESS__:FAIL:Return base + 20")\nelse: print("__CQ_HARNESS__:PASS")\n',
            hint: 'Write def heal_amt(base): then return base + 20.',
          },
          knowledgeCheck: {
            question: 'Which keyword sends a computed value back from a function?',
            options: ['return', 'send', 'output'],
            correctIndex: 0,
            explanation: 'return hands the computed value back to the caller.',
          },
        },
      },
    },
    cpp: {
      starterCode:
        '#include <iostream>\n\n// Define int megaDrain(int enemyHp) returning enemyHp - 30\nint megaDrain(int enemyHp) {\n    return enemyHp;\n}\n\nint main() {\n    std::cout << megaDrain(100) << std::endl;\n    return 0;\n}\n',
      solutionCode:
        '#include <iostream>\n\nint megaDrain(int enemyHp) {\n    return enemyHp - 30;\n}\n\nint main() {\n    std::cout << megaDrain(100) << std::endl;\n    return 0;\n}\n',
      expectedStdoutIncludes: ['70'],
      targetConceptPattern: 'int\\s+megaDrain\\s*\\(\\s*int\\s+\\w+\\s*\\)',
      targetConceptName: 'typed C++ function',
      efficiencyTip: 'Define int megaDrain(int enemyHp) above main() and return enemyHp - 30.',
      fieldGuide: {
        conceptTitle: 'Functions in C++',
        conceptTag: 'Level 8 · C++ Functions',
        summary:
          'C++ functions explicitly state BOTH what type they return (like int or void) and the type of each parameter right in their signature.',
        analogy:
          'A C++ function header is a strict contract: "Hand me an int enemyHp, and I promise to return an int!"',
        demoType: 'function',
        syntaxTitle: 'int megaDrain(int enemyHp) { return enemyHp - 30; }',
        exampleCode: 'int boost(int power) {\n    return power + 15;\n}',
        lineByLine: [
          { code: 'int megaDrain(...)', explanation: 'Return type is int.' },
          { code: '(int enemyHp)', explanation: 'Parameter enemyHp is also an int.' },
          { code: 'return enemyHp - 30;', explanation: 'Returns the computed integer.' },
        ],
        knowledgeCheck: {
          question: 'What does the first "int" in "int megaDrain(int hp)" mean?',
          options: ['The type of value the function returns', 'The function runs forever', 'It takes no parameters'],
          correctIndex: 0,
          explanation: 'The leading type specifies what data type the function returns.',
        },
        introduction: {
          whatIsIt:
            'Functions in C++ are typed, self-contained blocks defined outside main() that you can invoke cleanly from main() or other functions.',
          whyUseIt:
            'Breaking code into small, typed functions makes C++ programs modular, readable, and easy to verify.',
          whenUseful:
            'Every reusable battle ability, helper calculation, or algorithm (like binarySearch or surge) is written as a function.',
          analogy:
            'main() is the team captain calling out plays; helper functions are specialized moves your team executes on command.',
        },
        detailedExplanation: {
          steps: [
            '1. Define helper functions ABOVE main() so main() already knows they exist.',
            '2. Write ReturnType functionName(ParamType paramName) { ... }.',
            '3. Use void as the return type if a function only prints and returns nothing.',
            '4. Use return value; inside non-void functions to deliver the answer.',
          ],
          keyTerms: [
            { term: 'Return Type', definition: 'Type placed before the function name (int, double, std::string, void).' },
            { term: 'void', definition: 'Special return type meaning "this function returns no value".' },
            { term: 'Call Stack', definition: 'Memory area keeping track of active function calls and local variables.' },
          ],
          underTheHood:
            'Because C++ knows exact parameter and return types at compile time, function calls run directly via CPU registers with minimal overhead.',
          commonMistakes: [
            'Defining a function BELOW main() without declaring its prototype above main().',
            'Promising int return type but forgetting a return statement!',
          ],
        },
        syntaxGuide: {
          syntaxPattern: 'int add(int a, int b) {\n    return a + b;\n}\nvoid announce() {\n    std::cout << "Go!" << std::endl;\n}',
          symbolBreakdown: [
            { symbol: 'int add(...)', meaning: 'Returns an int.' },
            { symbol: 'void', meaning: 'Returns nothing.' },
          ],
          pythonVsCppDiff: [
            'C++ requires explicit return and parameter types; Python uses def name(a, b):.',
            'C++ requires functions to be declared above where they are called.',
          ],
          commonSyntaxErrors: [
            'error: non-void function does not return a value -> Add return ...;.',
            'error: use of undeclared identifier -> Move the function above main().',
          ],
        },
        workedExamples: [
          {
            tier: 'Beginner',
            title: 'Simple Typed Helper Function',
            code: '#include <iostream>\n\nint doublePower(int p) {\n    return p * 2;\n}\n\nint main() {\n    std::cout << doublePower(15) << std::endl;\n    return 0;\n}',
            lineByLine: [
              { code: 'int doublePower(int p)', explanation: 'Takes int p, returns int.' },
            ],
            expectedOutput: '30',
            howOutputIsProduced: 'doublePower(15) returns 30 into std::cout.',
          },
          {
            tier: 'Intermediate',
            title: 'Combining void and int Functions',
            code: '#include <iostream>\n#include <algorithm>\n\nint netDamage(int raw, int shield) {\n    return std::max(0, raw - shield);\n}\n\nint main() {\n    std::cout << netDamage(40, 15) + netDamage(10, 25) << std::endl;\n    return 0;\n}',
            lineByLine: [
              { code: 'std::max(0, raw - shield)', explanation: 'Clamps minimum damage at 0.' },
            ],
            expectedOutput: '25',
            howOutputIsProduced: '25 + 0 = 25.',
          },
          {
            tier: 'Battle Practical',
            title: 'Boss Signature Drain Function',
            code: '#include <iostream>\n\nint megaDrain(int enemyHp) {\n    return enemyHp - 30;\n}\n\nint main() {\n    std::cout << megaDrain(100) << std::endl;\n    return 0;\n}',
            lineByLine: [
              { code: 'return enemyHp - 30;', explanation: 'Computes remaining HP.' },
            ],
            expectedOutput: '70',
            howOutputIsProduced: 'Prints 70.',
          },
        ],
        practice: {
          predictOutput: {
            prompt: 'What does this C++ program output?',
            code: '#include <iostream>\nint addFive(int n) { return n + 5; }\nint main() {\n    std::cout << addFive(addFive(10)) << std::endl;\n    return 0;\n}',
            options: ['20', '15', '10'],
            correctIndex: 0,
            explanation: 'Inner addFive(10) returns 15, then outer addFive(15) returns 20.',
          },
          fillBlank: {
            prompt: 'Specify the return type for a C++ function that ONLY prints and returns no value.',
            templateBefore: '',
            templateAfter: ' shout() { std::cout << "Go!" << std::endl; }',
            acceptedAnswers: ['void'],
            hint: '4-letter C++ keyword meaning "empty / no return value".',
            explanation: 'void indicates a function does not return a value.',
          },
          findError: {
            prompt: 'What is wrong with this C++ function?',
            buggyCode: 'int triple(int x) {\n    int ans = x * 3;\n}',
            options: ['Missing return ans; statement', 'int cannot be multiplied', 'Missing main inside triple'],
            correctIndex: 0,
            explanation: 'A function declared with return type int must return an int.',
          },
          miniCoding: {
            prompt: 'Write int healAmt(int base) returning base + 20, then print healAmt(30) -> 50.',
            starterCode: '#include <iostream>\n\nint healAmt(int base) {\n    return base;\n}\n\nint main() {\n    std::cout << healAmt(30) << std::endl;\n    return 0;\n}\n',
            solutionCode: '#include <iostream>\n\nint healAmt(int base) {\n    return base + 20;\n}\n\nint main() {\n    std::cout << healAmt(30) << std::endl;\n    return 0;\n}\n',
            expectedStdoutIncludes: ['50'],
            hint: 'Change return base; to return base + 20;.',
          },
          knowledgeCheck: {
            question: 'What does the first "int" in "int megaDrain(int hp)" mean?',
            options: ['The type of value the function returns', 'The function runs forever', 'It takes no parameters'],
            correctIndex: 0,
            explanation: 'The leading type specifies what data type the function returns.',
          },
        },
      },
    },
  },
];
