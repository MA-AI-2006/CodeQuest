import type { BattleChallenge } from '../types/game';

export const WORLD3_CHALLENGES: BattleChallenge[] = [
  // =========================================================
  // LEVEL 14 — DSA: BINARY SEARCH & COMPLEXITY
  // =========================================================
  {
    id: 'w3_searching',
    worldId: 3,
    regionOrder: 14,
    conceptId: 'dsa_searching',
    requiredConcepts: ['loops', 'collections', 'functions', 'dsa_searching'],
    regionName: 'Prism Tunnel',
    mapCoords: { x: 76, y: 70 },
    encounterType: 'wild',
    enemyName: 'Wild Crystalis',
    enemyCreatureId: 'crystalis',
    enemyLevel: 14,
    enemyMaxHp: 245,
    enemyAttack: 32,
    enemyIntent: 'Refraction Pulse (32 dmg)',
    cardUsedId: 'card_binary_beam',
    objectiveTitle: 'Binary Search Weak Point',
    objectiveDescription:
      'Use binary search on sorted frequencies [10, 25, 40, 55, 70, 85] to find the index of target 70 (index 4) and print 4!',
    rewardXp: 240,
    rewardCoins: 120,
    unlockCardId: 'card_binary_beam',
    unlockCreatureId: 'crystalis',
    python: {
      starterCode:
        'def find_index(arr, target):\n    left, right = 0, len(arr) - 1\n    while left <= right:\n        mid = (left + right) // 2\n        if arr[mid] == target:\n            return mid\n        # Complete the binary search branches\n        left += 1\n    return -1\n\nfreqs = [10, 25, 40, 55, 70, 85]\nprint(find_index(freqs, 70))\n',
      solutionCode:
        'def find_index(arr, target):\n    left, right = 0, len(arr) - 1\n    while left <= right:\n        mid = (left + right) // 2\n        if arr[mid] == target:\n            return mid\n        elif arr[mid] < target:\n            left = mid + 1\n        else:\n            right = mid - 1\n    return -1\n\nfreqs = [10, 25, 40, 55, 70, 85]\nprint(find_index(freqs, 70))\n',
      harnessCode: `
if find_index([10, 25, 40, 55, 70, 85], 70) != 4 or find_index([10, 25, 40], 10) != 0 or find_index([10, 25, 40], 99) != -1:
    print("__CQ_HARNESS__:FAIL:Binary search must return exact index or -1 when missing.")
else:
    print("__CQ_HARNESS__:PASS")
`,
      expectedStdoutIncludes: ['4'],
      targetConceptPattern: 'mid\\s*\\+\\s*1|mid\\s*-\\s*1',
      targetConceptName: 'O(log n) binary search',
      efficiencyTip: 'Cut the search range in half each loop with left = mid + 1 and right = mid - 1.',
      fieldGuide: {
        conceptTitle: 'Complexity & Binary Search',
        conceptTag: 'Level 14 · Binary Search',
        summary:
          'Scanning items one by one takes O(n) steps. When data is sorted, Binary Search checks the middle and cuts the search space in half every step—O(log n)!',
        analogy:
          'Opening a dictionary straight to the middle: if your word comes later alphabetically, you throw away the entire left half in one blink!',
        demoType: 'algorithm',
        syntaxTitle: 'mid = (left + right) // 2',
        exampleCode: 'if arr[mid] < target:\n    left = mid + 1\nelse:\n    right = mid - 1',
        lineByLine: [
          { code: '(left + right) // 2', explanation: 'Finds the middle index safely.' },
          { code: 'left = mid + 1', explanation: 'Discards the left half because target must be further right.' },
        ],
        knowledgeCheck: {
          question: 'What is the time complexity of Binary Search on n sorted items?',
          options: ['O(log n)', 'O(n^2)', 'O(n!)'],
          correctIndex: 0,
          explanation: 'Halving the search window on each comparison gives logarithmic O(log n) speed.',
        },
        introduction: {
          whatIsIt:
            'Binary Search is a fast search algorithm for SORTED lists that repeatedly checks the middle element and eliminates half of the remaining candidates.',
          whyUseIt:
            'Linear search through 1,000,000 sorted entries takes up to 1,000,000 checks. Binary search finishes in at most 20 checks!',
          whenUseful:
            'Searching sorted IDs, spellbooks, leaderboards, or finding threshold boundaries.',
          analogy:
            'Think of the "Guess a Number 1–100" game: guessing 50 immediately cuts 50 possibilities away with one question ("higher or lower?").',
        },
        detailedExplanation: {
          steps: [
            '1. Prerequisite: The input array MUST be sorted in order!',
            '2. Maintain two boundary pointers: left = 0 and right = len(arr) - 1.',
            '3. While left <= right, compute mid = (left + right) // 2.',
            '4. If arr[mid] == target, return mid! If arr[mid] < target, move left = mid + 1. Otherwise move right = mid - 1.',
            '5. If the loop ends (left > right), the target isn’t present—return -1.',
          ],
          keyTerms: [
            { term: 'Time Complexity O(log n)', definition: 'Steps grow by just +1 each time input size doubles.' },
            { term: 'Midpoint', definition: 'Middle index between left and right bounds.' },
          ],
          underTheHood:
            'Moving left = mid + 1 or right = mid - 1 guarantees the search interval shrinks strictly every step—preventing infinite loops.',
          commonMistakes: [
            'Setting left = mid instead of mid + 1 can freeze forever when only 2 items remain.',
            'Using while left < right instead of <= skips checking the last single element.',
          ],
        },
        syntaxGuide: {
          syntaxPattern: 'while left <= right:\n    mid = (left + right) // 2\n    if arr[mid] == target: return mid\n    elif arr[mid] < target: left = mid + 1\n    else: right = mid - 1',
          symbolBreakdown: [
            { symbol: 'left <= right', meaning: 'Stops only when search window is completely empty.' },
            { symbol: 'mid + 1 / mid - 1', meaning: 'Excludes mid since we already checked arr[mid].' },
          ],
          pythonVsCppDiff: [
            'Python uses // 2; C++ uses integer / 2 and avoids overflow via left + (right - left) / 2.',
          ],
          commonSyntaxErrors: [
            'Floating point mid with single / instead of // causes TypeError on list indexing.',
          ],
        },
        workedExamples: [
          {
            tier: 'Beginner',
            title: 'Tracing Binary Search on 5 Numbers',
            code: 'arr = [2, 5, 8, 12, 16]\nleft, right = 0, 4\nmid = (left + right) // 2\nprint("Middle value:", arr[mid])',
            lineByLine: [
              { code: 'mid = (0 + 4) // 2', explanation: 'Index 2 -> value 8.' },
            ],
            expectedOutput: 'Middle value: 8',
            howOutputIsProduced: 'First check lands straight on index 2.',
          },
          {
            tier: 'Intermediate',
            title: 'Target Not Found Returns -1',
            code: 'def bsearch(arr, t):\n    l, r = 0, len(arr) - 1\n    while l <= r:\n        m = (l + r) // 2\n        if arr[m] == t: return m\n        elif arr[m] < t: l = m + 1\n        else: r = m - 1\n    return -1\nprint(bsearch([10, 20, 30], 25))',
            lineByLine: [
              { code: 'return -1', explanation: '25 lies between 20 and 30; pointers cross and return -1.' },
            ],
            expectedOutput: '-1',
            howOutputIsProduced: 'Outputs -1 cleanly.',
          },
          {
            tier: 'Battle Practical',
            title: 'Locating Crystal Frequency 70',
            code: 'def find_index(arr, target):\n    left, right = 0, len(arr) - 1\n    while left <= right:\n        mid = (left + right) // 2\n        if arr[mid] == target: return mid\n        elif arr[mid] < target: left = mid + 1\n        else: right = mid - 1\n    return -1\nprint(find_index([10, 25, 40, 55, 70, 85], 70))',
            lineByLine: [
              { code: 'mid = 2 (40) -> left = 3 -> mid = 4 (70)', explanation: 'Finds 70 at index 4 in just 2 steps!' },
            ],
            expectedOutput: '4',
            howOutputIsProduced: 'Prints 4.',
          },
        ],
        practice: {
          predictOutput: {
            prompt: 'On [10, 20, 30, 40, 50], what index does mid check FIRST?',
            code: 'left, right = 0, 4\nmid = (left + right) // 2\nprint(mid)',
            options: ['2 (value 30)', '0 (value 10)', '4 (value 50)'],
            correctIndex: 0,
            explanation: '(0 + 4) // 2 = 2, which holds 30.',
          },
          fillBlank: {
            prompt: 'Update right when target is smaller than arr[mid].',
            templateBefore: 'else:\n    right = ',
            templateAfter: '',
            acceptedAnswers: ['mid - 1'],
            hint: 'One slot to the left of mid.',
            explanation: 'right = mid - 1 shrinks the window to the left half.',
          },
          findError: {
            prompt: 'What precondition does Binary Search REQUIRE to work?',
            buggyCode: 'find_index([50, 10, 80, 20], 20)',
            options: ['The input list must be sorted first', 'List cannot contain 10', 'Target must be at index 0'],
            correctIndex: 0,
            explanation: 'Binary Search only works reliably on sorted sequences.',
          },
          miniCoding: {
            prompt: 'Finish mid calculation and branch so find_first([3, 6, 9, 12], 9) prints 2.',
            starterCode: 'def find_first(arr, target):\n    l, r = 0, len(arr) - 1\n    while l <= r:\n        mid = (l + r) // 2\n        if arr[mid] == target: return mid\n        elif arr[mid] < target: l = mid + 1\n        else: r = l  # Fix this line!\n    return -1\nprint(find_first([3, 6, 9, 12], 9))\n',
            solutionCode: 'def find_first(arr, target):\n    l, r = 0, len(arr) - 1\n    while l <= r:\n        mid = (l + r) // 2\n        if arr[mid] == target: return mid\n        elif arr[mid] < target: l = mid + 1\n        else: r = mid - 1\n    return -1\nprint(find_first([3, 6, 9, 12], 9))\n',
            expectedStdoutIncludes: ['2'],
            hint: 'Change r = l to r = mid - 1.',
          },
          knowledgeCheck: {
            question: 'What is the time complexity of Binary Search on n sorted items?',
            options: ['O(log n)', 'O(n^2)', 'O(n!)'],
            correctIndex: 0,
            explanation: 'Halving the search range each step yields O(log n).',
          },
        },
      },
    },
    cpp: {
      starterCode:
        '#include <iostream>\n#include <vector>\n\nint findIndex(const std::vector<int>& arr, int target) {\n    int left = 0;\n    int right = (int)arr.size() - 1;\n    while (left <= right) {\n        int mid = left + (right - left) / 2;\n        if (arr[mid] == target) return mid;\n        // Complete binary search bounds\n        left++;\n    }\n    return -1;\n}\n\nint main() {\n    std::vector<int> freqs = {10, 25, 40, 55, 70, 85};\n    std::cout << findIndex(freqs, 70) << std::endl;\n    return 0;\n}\n',
      solutionCode:
        '#include <iostream>\n#include <vector>\n\nint findIndex(const std::vector<int>& arr, int target) {\n    int left = 0;\n    int right = (int)arr.size() - 1;\n    while (left <= right) {\n        int mid = left + (right - left) / 2;\n        if (arr[mid] == target) return mid;\n        if (arr[mid] < target) left = mid + 1;\n        else right = mid - 1;\n    }\n    return -1;\n}\n\nint main() {\n    std::vector<int> freqs = {10, 25, 40, 55, 70, 85};\n    std::cout << findIndex(freqs, 70) << std::endl;\n    return 0;\n}\n',
      expectedStdoutIncludes: ['4'],
      targetConceptPattern: 'mid\\s*\\+\\s*1[\\s\\S]*mid\\s*-\\s*1',
      targetConceptName: 'C++ O(log n) binary search',
      efficiencyTip: 'Adjust left = mid + 1 and right = mid - 1 for true O(log n) speed.',
      fieldGuide: {
        conceptTitle: 'Binary Search in C++',
        conceptTag: 'Level 14 · C++ Binary Search',
        summary:
          'Binary Search computes mid = left + (right - left) / 2 and eliminates half the remaining elements on each comparison.',
        analogy:
          'Even across 1,000,000 sorted crystals, Binary Search finds the target in at most 20 checks!',
        demoType: 'algorithm',
        syntaxTitle: 'int mid = left + (right - left) / 2;',
        exampleCode: 'if (arr[mid] < target) left = mid + 1;\nelse right = mid - 1;',
        lineByLine: [
          { code: 'left + (right - left) / 2', explanation: 'Overflow-safe midpoint calculation in C++.' },
          { code: 'const std::vector<int>&', explanation: 'Passes vector by read-only reference in O(1) instead of copying!' },
        ],
        knowledgeCheck: {
          question: 'Why pass "const std::vector<int>& arr" by reference?',
          options: ['Avoids copying the entire vector in memory', 'Makes the vector unsorted', 'Allows infinite loops'],
          correctIndex: 0,
          explanation: 'Passing by const reference keeps the search O(log n) instead of O(n) copy overhead.',
        },
        introduction: {
          whatIsIt:
            'Binary Search in C++ uses two integer indices (left, right) to locate a target in a sorted std::vector in O(log n) time.',
          whyUseIt:
            'Combined with passing by const reference (&), C++ executes binary searches at hardware speed.',
          whenUseful:
            'Fast lookups on sorted arrays, game tables, or monotonic numeric answers.',
          analogy:
            'Like splitting a sorted deck of cards down the exact center over and over.',
        },
        detailedExplanation: {
          steps: [
            '1. Pass the vector as const std::vector<int>& arr so C++ doesn’t duplicate the array.',
            '2. Compute mid = left + (right - left) / 2; to avoid integer overflow on huge arrays.',
            '3. Compare arr[mid] to target and advance left = mid + 1 or right = mid - 1.',
          ],
          keyTerms: [
            { term: 'const Reference (&)', definition: 'Passes the original container safely without copying or modifying it.' },
            { term: 'Overflow-safe Midpoint', definition: 'left + (right - left) / 2 stays safe even near INT_MAX.' },
          ],
          underTheHood:
            'With contiguous memory in std::vector, jumping directly to arr[mid] takes O(1) pointer arithmetic.',
          commonMistakes: [
            'Passing std::vector<int> arr by value—copies the whole vector in O(n)!',
            'Using arr.size() - 1 without (int) cast when empty (size_t underflow).',
          ],
        },
        syntaxGuide: {
          syntaxPattern: 'while (left <= right) {\n    int mid = left + (right - left) / 2;\n    if (arr[mid] == target) return mid;\n    if (arr[mid] < target) left = mid + 1;\n    else right = mid - 1;\n}',
          symbolBreakdown: [
            { symbol: 'const T&', meaning: 'Read-only reference parameter.' },
          ],
          pythonVsCppDiff: [
            'C++ requires passing containers by const& for zero-copy efficiency; Python always passes object references automatically.',
          ],
          commonSyntaxErrors: [
            'Infinite loop if left = mid instead of mid + 1.',
          ],
        },
        workedExamples: [
          {
            tier: 'Beginner',
            title: 'Overflow-Safe Midpoint',
            code: '#include <iostream>\nint main() { int l = 0, r = 4; std::cout << l + (r - l) / 2 << std::endl; return 0; }',
            lineByLine: [{ code: 'l + (r - l) / 2', explanation: 'Computes 2.' }],
            expectedOutput: '2',
            howOutputIsProduced: 'Prints 2.',
          },
          {
            tier: 'Intermediate',
            title: 'Missing Target Returns -1',
            code: '#include <iostream>\n#include <vector>\nint bsearch(const std::vector<int>& a, int t) {\n    int l = 0, r = (int)a.size() - 1;\n    while (l <= r) { int m = l + (r - l) / 2; if (a[m] == t) return m; if (a[m] < t) l = m + 1; else r = m - 1; }\n    return -1;\n}\nint main() { std::cout << bsearch({10, 20, 30}, 25) << std::endl; return 0; }',
            lineByLine: [{ code: 'return -1;', explanation: 'Returned when loop finishes without finding t.' }],
            expectedOutput: '-1',
            howOutputIsProduced: 'Prints -1.',
          },
          {
            tier: 'Battle Practical',
            title: 'Locating Frequency 70',
            code: '#include <iostream>\n#include <vector>\nint findIndex(const std::vector<int>& arr, int target) {\n    int l = 0, r = (int)arr.size() - 1;\n    while (l <= r) { int m = l + (r - l) / 2; if (arr[m] == target) return m; if (arr[m] < target) l = m + 1; else r = m - 1; }\n    return -1;\n}\nint main() { std::vector<int> f = {10, 25, 40, 55, 70, 85}; std::cout << findIndex(f, 70) << std::endl; return 0; }',
            lineByLine: [{ code: 'findIndex(f, 70)', explanation: 'Returns 4.' }],
            expectedOutput: '4',
            howOutputIsProduced: 'Prints 4.',
          },
        ],
        practice: {
          predictOutput: {
            prompt: 'What index does mid equal first for left = 0, right = 4?',
            code: 'int mid = left + (right - left) / 2;',
            options: ['2', '1', '3'],
            correctIndex: 0,
            explanation: '0 + (4 - 0) / 2 = 2.',
          },
          fillBlank: {
            prompt: 'Advance left past mid when arr[mid] < target.',
            templateBefore: 'if (arr[mid] < target) left = ',
            templateAfter: ';',
            acceptedAnswers: ['mid + 1'],
            hint: 'Move one past mid.',
            explanation: 'left = mid + 1 discards the left half.',
          },
          findError: {
            prompt: 'Why is void scan(std::vector<int> v) slower than const std::vector<int>& v?',
            buggyCode: 'int findIndex(std::vector<int> arr, int target)',
            options: ['Passing by value copies the entire vector on every call', 'const makes vectors unsorted', 'int cannot be compared'],
            correctIndex: 0,
            explanation: 'Pass large vectors by const reference (&) to avoid O(n) copying.',
          },
          miniCoding: {
            prompt: 'Fix the else branch so findFirst({3, 6, 9, 12}, 9) prints 2.',
            starterCode: '#include <iostream>\n#include <vector>\nint findFirst(const std::vector<int>& a, int t) {\n    int l = 0, r = (int)a.size() - 1;\n    while (l <= r) {\n        int m = l + (r - l) / 2;\n        if (a[m] == t) return m;\n        if (a[m] < t) l = m + 1;\n        else r = l; // Fix this!\n    }\n    return -1;\n}\nint main() { std::cout << findFirst({3, 6, 9, 12}, 9) << std::endl; return 0; }\n',
            solutionCode: '#include <iostream>\n#include <vector>\nint findFirst(const std::vector<int>& a, int t) {\n    int l = 0, r = (int)a.size() - 1;\n    while (l <= r) {\n        int m = l + (r - l) / 2;\n        if (a[m] == t) return m;\n        if (a[m] < t) l = m + 1;\n        else r = m - 1;\n    }\n    return -1;\n}\nint main() { std::cout << findFirst({3, 6, 9, 12}, 9) << std::endl; return 0; }\n',
            expectedStdoutIncludes: ['2'],
            hint: 'Replace r = l; with r = m - 1;.',
          },
          knowledgeCheck: {
            question: 'Why pass "const std::vector<int>& arr" by reference?',
            options: ['Avoids copying the entire vector in memory', 'Makes the vector unsorted', 'Allows infinite loops'],
            correctIndex: 0,
            explanation: 'Passing by const reference avoids O(n) copying.',
          },
        },
      },
    },
  },

  // =========================================================
  // LEVEL 15 — DSA: SORTING
  // =========================================================
  {
    id: 'w3_sorting',
    worldId: 3,
    regionOrder: 15,
    conceptId: 'dsa_sorting',
    requiredConcepts: ['loops', 'collections', 'dsa_searching', 'dsa_sorting'],
    regionName: 'Sorting Vault',
    mapCoords: { x: 84, y: 54 },
    encounterType: 'trainer',
    enemyName: 'Strategist Zane',
    enemyCreatureId: 'voltling',
    enemyLevel: 15,
    enemyMaxHp: 260,
    enemyAttack: 34,
    enemyIntent: 'Overclocked Strike (34 dmg)',
    cardUsedId: 'card_sort_barrage',
    objectiveTitle: 'Sort Your Battle Squad',
    objectiveDescription:
      'Sort squad powers [42, 18, 95, 63] in ascending order and print the strongest (last) power: 95!',
    rewardXp: 260,
    rewardCoins: 130,
    python: {
      starterCode:
        'squad = [42, 18, 95, 63]\n# Sort squad in ascending order, then print squad[-1]\nprint(squad[-1])\n',
      solutionCode:
        'squad = [42, 18, 95, 63]\nsquad.sort()\nprint(squad[-1])\n',
      harnessCode: `
if squad != [18, 42, 63, 95]:
    print("__CQ_HARNESS__:FAIL:Sort squad in ascending order [18, 42, 63, 95].")
else:
    print("__CQ_HARNESS__:PASS")
`,
      expectedStdoutIncludes: ['95'],
      targetConceptPattern: '\\bsort\\b|sorted\\s*\\(',
      targetConceptName: 'O(n log n) sorting',
      efficiencyTip: 'Use squad.sort() for fast O(n log n) Timsort.',
      fieldGuide: {
        conceptTitle: 'Sorting Algorithms & Efficiency',
        conceptTag: 'Level 15 · Sorting',
        summary:
          'Sorting arranges data in order (smallest to largest or vice versa) so algorithms like Binary Search and leaderboards work smoothly.',
        analogy:
          'Bubble Sort compares neighbors slowly in O(n²); fast divide-and-conquer sorts like Merge Sort and Timsort run in O(n log n)!',
        demoType: 'algorithm',
        syntaxTitle: 'squad.sort()  |  sorted(squad)',
        exampleCode: 'nums = [9, 2, 5]\nnums.sort()\nprint(nums)  # [2, 5, 9]',
        lineByLine: [
          { code: 'squad.sort()', explanation: 'Sorts the list in place using Timsort.' },
          { code: 'squad[-1]', explanation: 'Reads the last (largest) element.' },
        ],
        knowledgeCheck: {
          question: 'What is the time complexity of efficient comparison sorts like Merge Sort and Timsort?',
          options: ['O(n log n)', 'O(1)', 'O(2^n)'],
          correctIndex: 0,
          explanation: 'Efficient general-purpose comparison sorts run in O(n log n).',
        },
        introduction: {
          whatIsIt:
            'Sorting puts an unordered collection into ascending or descending order according to a key or value.',
          whyUseIt:
            'Sorting enables O(log n) binary search, top-K leaderboards, turn-order priority, and duplicate detection.',
          whenUseful:
            'Whenever ordering creatures by speed, ranking scores, or preparing arrays for searching.',
          analogy:
            'Think of organizing playing cards in your hand from lowest to highest before playing your strongest card.',
        },
        detailedExplanation: {
          steps: [
            '1. Simple Bubble/Insertion Sort scans repeatedly and takes O(n²) time—fine for 10 items, too slow for 100,000.',
            '2. Fast O(n log n) algorithms (Merge Sort, Quicksort, Timsort) divide lists into smaller sorted pieces and merge them.',
            '3. In Python, list.sort() sorts in-place (returns None), while sorted(list) returns a brand-new sorted list!',
            '4. Pass reverse=True to sort largest-to-smallest.',
          ],
          keyTerms: [
            { term: 'In-Place Sort', definition: 'Reorders the original list directly (list.sort()).' },
            { term: 'O(n log n)', definition: 'Optimal comparison sorting time complexity.' },
          ],
          underTheHood:
            'Python’s Timsort detects naturally ordered runs inside your data and merges them in O(n log n) worst-case time.',
          commonMistakes: [
            'Writing x = nums.sort()—because .sort() modifies nums in place and returns None! Use nums.sort() on its own line, or x = sorted(nums).',
          ],
        },
        syntaxGuide: {
          syntaxPattern: 'nums.sort()               # modifies nums in place\ncopy = sorted(nums)       # creates new sorted list\nnums.sort(reverse=True)   # descending order',
          symbolBreakdown: [
            { symbol: '.sort()', meaning: 'Mutates list, returns None.' },
            { symbol: 'sorted()', meaning: 'Returns a new sorted list.' },
          ],
          pythonVsCppDiff: [
            'Python has .sort() and sorted(); C++ uses std::sort(v.begin(), v.end()) from <algorithm>.',
          ],
          commonSyntaxErrors: [
            'Printing None because of print(nums.sort()).',
          ],
        },
        workedExamples: [
          {
            tier: 'Beginner',
            title: 'In-Place Sort vs sorted()',
            code: 'a = [30, 10, 20]\nb = sorted(a)\nprint(a)\nprint(b)',
            lineByLine: [
              { code: 'sorted(a)', explanation: 'Leaves a untouched and builds b = [10, 20, 30].' },
            ],
            expectedOutput: '[30, 10, 20]\n[10, 20, 30]',
            howOutputIsProduced: 'Demonstrates non-destructive sorted().',
          },
          {
            tier: 'Intermediate',
            title: 'Descending Leaderboard',
            code: 'scores = [55, 92, 74]\nscores.sort(reverse=True)\nprint(scores[0])',
            lineByLine: [
              { code: 'reverse=True', explanation: 'Orders highest score first.' },
            ],
            expectedOutput: '92',
            howOutputIsProduced: 'Prints top score 92.',
          },
          {
            tier: 'Battle Practical',
            title: 'Finding Strongest Squad Member',
            code: 'squad = [42, 18, 95, 63]\nsquad.sort()\nprint(squad[-1])',
            lineByLine: [
              { code: 'squad.sort()', explanation: 'Arranges [18, 42, 63, 95].' },
              { code: 'squad[-1]', explanation: 'Grabs strongest power 95.' },
            ],
            expectedOutput: '95',
            howOutputIsProduced: 'Prints 95.',
          },
        ],
        practice: {
          predictOutput: {
            prompt: 'What does this code print?',
            code: 'x = [3, 1, 2]\ny = x.sort()\nprint(y)',
            options: ['None', '[1, 2, 3]', '[3, 1, 2]'],
            correctIndex: 0,
            explanation: 'list.sort() sorts in-place and returns None!',
          },
          fillBlank: {
            prompt: 'Return a NEW sorted list without modifying raw.',
            templateBefore: 'clean = ',
            templateAfter: '(raw)',
            acceptedAnswers: ['sorted'],
            hint: 'Built-in Python function returning a sorted copy.',
            explanation: 'sorted(raw) returns a brand-new sorted list.',
          },
          findError: {
            prompt: 'Why does print(arr[0]) print None?',
            buggyCode: 'arr = [5, 2, 8]\narr = arr.sort()\nprint(arr)',
            options: ['arr.sort() returns None, overwriting arr', 'sort needs arguments', '8 is out of order'],
            correctIndex: 0,
            explanation: 'Call arr.sort() without assigning its return value, or use arr = sorted(arr).',
          },
          miniCoding: {
            prompt: 'Sort speeds = [50, 12, 88, 34] and print the fastest speed (88).',
            starterCode: 'speeds = [50, 12, 88, 34]\n# Sort and print the largest\n',
            solutionCode: 'speeds = [50, 12, 88, 34]\nspeeds.sort()\nprint(speeds[-1])\n',
            expectedStdoutIncludes: ['88'],
            hint: 'Call speeds.sort() then print(speeds[-1]).',
          },
          knowledgeCheck: {
            question: 'What is the time complexity of efficient comparison sorts like Merge Sort and Timsort?',
            options: ['O(n log n)', 'O(1)', 'O(2^n)'],
            correctIndex: 0,
            explanation: 'Efficient comparison-based sorting runs in O(n log n).',
          },
        },
      },
    },
    cpp: {
      starterCode:
        '#include <iostream>\n#include <vector>\n#include <algorithm>\n\nint main() {\n    std::vector<int> squad = {42, 18, 95, 63};\n    // Sort squad with std::sort(squad.begin(), squad.end())\n    std::cout << squad.back() << std::endl;\n    return 0;\n}\n',
      solutionCode:
        '#include <iostream>\n#include <vector>\n#include <algorithm>\n\nint main() {\n    std::vector<int> squad = {42, 18, 95, 63};\n    std::sort(squad.begin(), squad.end());\n    std::cout << squad.back() << std::endl;\n    return 0;\n}\n',
      expectedStdoutIncludes: ['95'],
      targetConceptPattern: 'std::sort\\s*\\(',
      targetConceptName: 'std::sort O(n log n)',
      efficiencyTip: 'Call std::sort(squad.begin(), squad.end()); from <algorithm>.',
      fieldGuide: {
        conceptTitle: 'Sorting in C++',
        conceptTag: 'Level 15 · C++ std::sort',
        summary:
          'C++ provides std::sort in <algorithm>, which sorts ranges in O(n log n) time using Introsort (a hybrid of Quicksort, Heapsort, and Insertion Sort).',
        analogy:
          'Pass squad.begin() and squad.end() like two bookmarks framing the section of the vector you want sorted!',
        demoType: 'algorithm',
        syntaxTitle: 'std::sort(squad.begin(), squad.end());',
        exampleCode: 'std::sort(v.begin(), v.end());',
        lineByLine: [
          { code: 'squad.begin(), squad.end()', explanation: 'Iterators marking start and past-the-end bounds.' },
          { code: 'squad.back()', explanation: 'Reads the last (largest) element.' },
        ],
        knowledgeCheck: {
          question: 'Which header provides std::sort in C++?',
          options: ['<algorithm>', '<iostream>', '<cmath>'],
          correctIndex: 0,
          explanation: 'std::sort is defined inside <algorithm>.',
        },
        introduction: {
          whatIsIt:
            'std::sort is C++’s ultra-fast standard sorting algorithm working on iterators.',
          whyUseIt:
            'It is typically 10x–50x faster than hand-written nested loops and guaranteed O(n log n) worst-case!',
          whenUseful:
            'Sorting combat initiative, inventory values, or preparing data for binary search.',
          analogy:
            'Point two laser markers (begin() and end()) at your vector, and Introsort arranges everything between them.',
        },
        detailedExplanation: {
          steps: [
            '1. Add #include <algorithm>.',
            '2. Call std::sort(v.begin(), v.end()); for ascending order.',
            '3. Pass std::greater<int>() as a 3rd argument for descending order!',
          ],
          keyTerms: [
            { term: 'Iterator', definition: 'Pointer-like position object pointing to elements in a container (.begin(), .end()).' },
            { term: 'Introsort', definition: 'C++’s guaranteed O(n log n) sorting engine.' },
          ],
          underTheHood:
            'Introsort uses Quicksort for speed, switches to Heapsort if recursion gets deep, and uses Insertion Sort for tiny partitions.',
          commonMistakes: [
            'Forgetting #include <algorithm>.',
            'Passing only the vector name std::sort(v) instead of iterators std::sort(v.begin(), v.end()).',
          ],
        },
        syntaxGuide: {
          syntaxPattern: '#include <algorithm>\nstd::sort(v.begin(), v.end());',
          symbolBreakdown: [
            { symbol: 'v.begin()', meaning: 'Iterator to element 0.' },
            { symbol: 'v.end()', meaning: 'Iterator one past the last element.' },
          ],
          pythonVsCppDiff: [
            'C++ std::sort takes two iterators so you can even sort just half of a vector!',
          ],
          commonSyntaxErrors: [
            'error: no matching function for call to "sort" -> Pass v.begin(), v.end().',
          ],
        },
        workedExamples: [
          {
            tier: 'Beginner',
            title: 'Ascending std::sort',
            code: '#include <iostream>\n#include <vector>\n#include <algorithm>\nint main() {\n    std::vector<int> v = {30, 10, 20};\n    std::sort(v.begin(), v.end());\n    std::cout << v[0] << " " << v[2] << std::endl;\n    return 0;\n}',
            lineByLine: [{ code: 'std::sort(v.begin(), v.end());', explanation: 'Orders {10, 20, 30}.' }],
            expectedOutput: '10 30',
            howOutputIsProduced: 'Prints smallest and largest.',
          },
          {
            tier: 'Intermediate',
            title: 'Descending Leaderboard Sort',
            code: '#include <iostream>\n#include <vector>\n#include <algorithm>\n#include <functional>\nint main() {\n    std::vector<int> s = {55, 92, 74};\n    std::sort(s.begin(), s.end(), std::greater<int>());\n    std::cout << s[0] << std::endl;\n    return 0;\n}',
            lineByLine: [{ code: 'std::greater<int>()', explanation: 'Sorts largest first.' }],
            expectedOutput: '92',
            howOutputIsProduced: 'Prints 92.',
          },
          {
            tier: 'Battle Practical',
            title: 'Strongest Squad Member',
            code: '#include <iostream>\n#include <vector>\n#include <algorithm>\nint main() {\n    std::vector<int> squad = {42, 18, 95, 63};\n    std::sort(squad.begin(), squad.end());\n    std::cout << squad.back() << std::endl;\n    return 0;\n}',
            lineByLine: [{ code: 'squad.back()', explanation: 'Returns 95.' }],
            expectedOutput: '95',
            howOutputIsProduced: 'Prints 95.',
          },
        ],
        practice: {
          predictOutput: {
            prompt: 'What does this C++ code print?',
            code: 'std::vector<int> v = {9, 3, 6};\nstd::sort(v.begin(), v.end());\nstd::cout << v[1];',
            options: ['6', '3', '9'],
            correctIndex: 0,
            explanation: 'Sorted vector is {3, 6, 9}, so v[1] is 6.',
          },
          fillBlank: {
            prompt: 'Pass the ending iterator for v to std::sort.',
            templateBefore: 'std::sort(v.begin(), ',
            templateAfter: ');',
            acceptedAnswers: ['v.end()'],
            hint: 'Matching end iterator method on v.',
            explanation: 'v.end() marks the end of the range.',
          },
          findError: {
            prompt: 'Why will this fail to compile?',
            buggyCode: 'std::sort(squad);',
            options: ['std::sort needs iterators: squad.begin(), squad.end()', 'squad must be a string', 'Missing return'],
            correctIndex: 0,
            explanation: 'Pass squad.begin(), squad.end() to std::sort.',
          },
          miniCoding: {
            prompt: 'Sort speeds = {50, 12, 88, 34} with std::sort and print 88.',
            starterCode: '#include <iostream>\n#include <vector>\n#include <algorithm>\nint main() {\n    std::vector<int> speeds = {50, 12, 88, 34};\n    // Sort speeds and print speeds.back()\n    return 0;\n}\n',
            solutionCode: '#include <iostream>\n#include <vector>\n#include <algorithm>\nint main() {\n    std::vector<int> speeds = {50, 12, 88, 34};\n    std::sort(speeds.begin(), speeds.end());\n    std::cout << speeds.back() << std::endl;\n    return 0;\n}\n',
            expectedStdoutIncludes: ['88'],
            hint: 'std::sort(speeds.begin(), speeds.end());',
          },
          knowledgeCheck: {
            question: 'Which header provides std::sort in C++?',
            options: ['<algorithm>', '<iostream>', '<cmath>'],
            correctIndex: 0,
            explanation: 'std::sort lives in <algorithm>.',
          },
        },
      },
    },
  },

  // =========================================================
  // LEVEL 16 — DSA: RECURSION & CALL STACKS
  // =========================================================
  {
    id: 'w3_recursion',
    worldId: 3,
    regionOrder: 16,
    conceptId: 'dsa_recursion',
    requiredConcepts: ['functions', 'dsa_recursion'],
    regionName: 'Echo Abyss',
    mapCoords: { x: 89, y: 36 },
    encounterType: 'miniboss',
    enemyName: 'Mini-Boss Fractal Golem',
    enemyCreatureId: 'pebblor',
    enemyLevel: 16,
    enemyMaxHp: 280,
    enemyAttack: 35,
    enemyIntent: 'Recursive Shatter (35 dmg)',
    cardUsedId: 'card_recursive_surge',
    objectiveTitle: 'Recursive Energy Surge',
    objectiveDescription:
      'Write a recursive function surge(n) computing factorial n! (base case n <= 1 returns 1). Print surge(5) -> 120!',
    rewardXp: 290,
    rewardCoins: 150,
    unlockCardId: 'card_recursive_surge',
    python: {
      starterCode:
        'def surge(n):\n    if n <= 1:\n        return 1\n    # Recursive step: return n * surge(n - 1)\n    return 1\n\nprint(surge(5))\n',
      solutionCode:
        'def surge(n):\n    if n <= 1:\n        return 1\n    return n * surge(n - 1)\n\nprint(surge(5))\n',
      harnessCode: `
if surge(5) != 120 or surge(4) != 24 or surge(1) != 1:
    print("__CQ_HARNESS__:FAIL:surge(n) must recursively compute n * surge(n - 1) with base case n <= 1 -> 1.")
else:
    print("__CQ_HARNESS__:PASS")
`,
      expectedStdoutIncludes: ['120'],
      targetConceptPattern: 'surge\\s*\\(\\s*n\\s*-\\s*1\\s*\\)',
      targetConceptName: 'recursion with base case',
      efficiencyTip: 'Keep the base case n <= 1 first and return n * surge(n - 1).',
      fieldGuide: {
        conceptTitle: 'Recursion & Call Stacks',
        conceptTag: 'Level 16 · Recursion',
        summary:
          'Recursion occurs when a function calls itself on a smaller subproblem until it hits a stopping rule called the base case.',
        analogy:
          'Like Russian nesting dolls or crystal echoes: each call opens a smaller echo until hitting the tiny core (n <= 1) and bounces the answer back up!',
        demoType: 'algorithm',
        syntaxTitle: 'if n <= 1: return 1\nreturn n * surge(n - 1)',
        exampleCode: 'def countdown(n):\n    if n == 0: return\n    countdown(n - 1)',
        lineByLine: [
          { code: 'if n <= 1: return 1', explanation: 'Base case stops the recursion cleanly.' },
          { code: 'n * surge(n - 1)', explanation: 'Recursive step shrinks n toward the base case.' },
        ],
        knowledgeCheck: {
          question: 'What happens if a recursive function lacks a reachable base case?',
          options: ['Infinite recursion / stack overflow error', 'It runs faster', 'It returns 0 automatically'],
          correctIndex: 0,
          explanation: 'Without a base case, calls keep piling onto the call stack until it overflows.',
        },
        introduction: {
          whatIsIt:
            'Recursion solves a big problem by breaking it into a smaller version of the exact same problem until reaching a trivial base case.',
          whyUseIt:
            'Trees, nested folders, fractal patterns, Divide-and-Conquer sorting, and graph DFS become remarkably short and clear with recursion.',
          whenUseful:
            'Whenever a problem naturally divides into identical smaller subproblems.',
          analogy:
            'Standing between two mirrors: each reflection contains a smaller reflection—only in code, the base case puts a solid stone at the end so reflections stop!',
        },
        detailedExplanation: {
          steps: [
            '1. Every recursive function MUST have two parts: a Base Case (when to stop immediately) and a Recursive Case (calling itself with smaller input).',
            '2. Each call gets its own private frame on the Call Stack remembering its own n.',
            '3. Once the base case returns 1, frames unwind from top to bottom multiplying results back up: 1 -> 2*1 -> 3*2 -> 4*6 -> 5*24 = 120.',
          ],
          keyTerms: [
            { term: 'Base Case', definition: 'Stopping condition that returns directly without making another recursive call.' },
            { term: 'Call Stack', definition: 'Stack of active function frames waiting for inner calls to return.' },
          ],
          underTheHood:
            'Python limits call-stack depth to ~1000 frames to catch runaway recursion before crashing.',
          commonMistakes: [
            'Calling surge(n) instead of surge(n - 1)—n never shrinks!',
            'Forgetting the return keyword before surge(n - 1).',
          ],
        },
        syntaxGuide: {
          syntaxPattern: 'def solve(n):\n    if n <= 1:\n        return 1\n    return n * solve(n - 1)',
          symbolBreakdown: [
            { symbol: 'if n <= 1:', meaning: 'Guards against infinite recursion.' },
            { symbol: 'solve(n - 1)', meaning: 'Strictly smaller subproblem.' },
          ],
          pythonVsCppDiff: [
            'Identical recursion concept in Python and C++; C++ stack frames are even faster and use less memory.',
          ],
          commonSyntaxErrors: [
            'RecursionError: maximum recursion depth exceeded -> Missing or unreachable base case.',
          ],
        },
        workedExamples: [
          {
            tier: 'Beginner',
            title: 'Recursive Sum 1..n',
            code: 'def sum_up(n):\n    if n <= 0: return 0\n    return n + sum_up(n - 1)\nprint(sum_up(4))',
            lineByLine: [
              { code: '4 + 3 + 2 + 1 + 0', explanation: 'Unwinds to 10.' },
            ],
            expectedOutput: '10',
            howOutputIsProduced: 'Prints 10.',
          },
          {
            tier: 'Intermediate',
            title: 'Tracing Unwind Order',
            code: 'def echo(n):\n    if n == 0: return\n    echo(n - 1)\n    print(n)\necho(3)',
            lineByLine: [
              { code: 'echo(n - 1) before print(n)', explanation: 'Prints AFTER returning, so 1, 2, 3!' },
            ],
            expectedOutput: '1\n2\n3',
            howOutputIsProduced: 'Deepest frame prints first while unwinding.',
          },
          {
            tier: 'Battle Practical',
            title: 'Fractal Golem Factorial Surge',
            code: 'def surge(n):\n    if n <= 1: return 1\n    return n * surge(n - 1)\nprint(surge(5))',
            lineByLine: [
              { code: '5 * 4 * 3 * 2 * 1', explanation: 'Computes 120.' },
            ],
            expectedOutput: '120',
            howOutputIsProduced: 'Prints 120.',
          },
        ],
        practice: {
          predictOutput: {
            prompt: 'What does sum_to(3) return?',
            code: 'def sum_to(n):\n    if n <= 1: return 1\n    return n + sum_to(n - 1)\nprint(sum_to(3))',
            options: ['6', '3', '4'],
            correctIndex: 0,
            explanation: '3 + sum_to(2) = 3 + (2 + 1) = 6.',
          },
          fillBlank: {
            prompt: 'Complete the recursive call so power_sum(n) shrinks toward 0.',
            templateBefore: 'return n + power_sum(',
            templateAfter: ')',
            acceptedAnswers: ['n - 1', 'n-1'],
            hint: 'Reduce n by 1.',
            explanation: 'n - 1 moves toward the base case.',
          },
          findError: {
            prompt: 'Why does this function crash with RecursionError?',
            buggyCode: 'def blast(n):\n    if n == 0: return 1\n    return blast(n)',
            options: ['blast(n) does not shrink n toward 0', 'return 1 should be 0', 'if needs else'],
            correctIndex: 0,
            explanation: 'Pass a smaller value like n - 1 so the base case is reached.',
          },
          miniCoding: {
            prompt: 'Complete tri(n) to return 1 + 2 + ... + n, then print tri(4) -> 10.',
            starterCode: 'def tri(n):\n    if n <= 0:\n        return 0\n    return n  # Fix recursive step!\nprint(tri(4))\n',
            solutionCode: 'def tri(n):\n    if n <= 0:\n        return 0\n    return n + tri(n - 1)\nprint(tri(4))\n',
            expectedStdoutIncludes: ['10'],
            hint: 'Return n + tri(n - 1).',
          },
          knowledgeCheck: {
            question: 'What happens if a recursive function lacks a reachable base case?',
            options: ['Infinite recursion / stack overflow error', 'It runs faster', 'It returns 0 automatically'],
            correctIndex: 0,
            explanation: 'Missing base cases overflow the call stack.',
          },
        },
      },
    },
    cpp: {
      starterCode:
        '#include <iostream>\n\nint surge(int n) {\n    if (n <= 1) return 1;\n    // Return n * surge(n - 1)\n    return 1;\n}\n\nint main() {\n    std::cout << surge(5) << std::endl;\n    return 0;\n}\n',
      solutionCode:
        '#include <iostream>\n\nint surge(int n) {\n    if (n <= 1) return 1;\n    return n * surge(n - 1);\n}\n\nint main() {\n    std::cout << surge(5) << std::endl;\n    return 0;\n}\n',
      expectedStdoutIncludes: ['120'],
      targetConceptPattern: 'surge\\s*\\(\\s*n\\s*-\\s*1\\s*\\)',
      targetConceptName: 'C++ recursive function',
      efficiencyTip: 'Include base case if (n <= 1) return 1; and return n * surge(n - 1);.',
      fieldGuide: {
        conceptTitle: 'Recursion in C++',
        conceptTag: 'Level 16 · C++ Recursion',
        summary:
          'Every recursive call pushes a fresh stack frame onto the C++ call stack until the base case unwinds them all.',
        analogy:
          'Stacking glowing plates: each call adds a plate; hitting return 1 unstacks them one by one!',
        demoType: 'algorithm',
        syntaxTitle: 'if (n <= 1) return 1;\nreturn n * surge(n - 1);',
        exampleCode: 'int fact(int n) { return n <= 1 ? 1 : n * fact(n - 1); }',
        lineByLine: [
          { code: 'if (n <= 1) return 1;', explanation: 'Base case stops recursion.' },
          { code: 'n * surge(n - 1);', explanation: 'Multiplies n by smaller subproblem.' },
        ],
        knowledgeCheck: {
          question: 'Where are active recursive function calls stored in memory?',
          options: ['The call stack', 'The graphics card', 'A text file'],
          correctIndex: 0,
          explanation: 'Each recursive invocation pushes a stack frame onto the call stack.',
        },
        introduction: {
          whatIsIt:
            'C++ functions can call themselves directly, delegating smaller subproblems onto the call stack.',
          whyUseIt:
            'Essential for trees, graph DFS, backtracking, and divide-and-conquer algorithms.',
          whenUseful:
            'Whenever a problem splits cleanly into smaller self-similar cases.',
          analogy:
            'A relay team of identical wizards: Wizard 5 hands (4) down the line until Wizard 1 hands back 1!',
        },
        detailedExplanation: {
          steps: [
            '1. Put the base case first so tiny inputs return immediately.',
            '2. Shrink the argument in the recursive call (n - 1).',
            '3. Return the combined result.',
          ],
          keyTerms: [
            { term: 'Stack Frame', definition: 'Memory holding one function call’s parameters and return address.' },
          ],
          underTheHood:
            'Each recursive frame lives on the thread’s call stack until it executes return.',
          commonMistakes: [
            'Writing surge(n--) instead of surge(n - 1)—n-- passes n BEFORE decrementing, causing infinite recursion!',
          ],
        },
        syntaxGuide: {
          syntaxPattern: 'int f(int n) {\n    if (n <= 1) return 1;\n    return n * f(n - 1);\n}',
          symbolBreakdown: [
            { symbol: 'n - 1', meaning: 'Always use n - 1, never n-- in recursive arguments!' },
          ],
          pythonVsCppDiff: [
            'C++ recursion executes natively on the hardware call stack with minimal overhead.',
          ],
          commonSyntaxErrors: [
            'Stack overflow from missing base case or using n--.',
          ],
        },
        workedExamples: [
          {
            tier: 'Beginner',
            title: 'Recursive Sum',
            code: '#include <iostream>\nint sumUp(int n) { return n <= 0 ? 0 : n + sumUp(n - 1); }\nint main() { std::cout << sumUp(4) << std::endl; return 0; }',
            lineByLine: [{ code: 'sumUp(4)', explanation: '4 + 3 + 2 + 1 = 10.' }],
            expectedOutput: '10',
            howOutputIsProduced: 'Prints 10.',
          },
          {
            tier: 'Intermediate',
            title: 'Unwind Printing 1, 2, 3',
            code: '#include <iostream>\nvoid echo(int n) { if (n == 0) return; echo(n - 1); std::cout << n << std::endl; }\nint main() { echo(3); return 0; }',
            lineByLine: [{ code: 'echo(n - 1);', explanation: 'Runs before printing.' }],
            expectedOutput: '1\n2\n3',
            howOutputIsProduced: 'Prints while unwinding.',
          },
          {
            tier: 'Battle Practical',
            title: 'Factorial Surge',
            code: '#include <iostream>\nint surge(int n) { if (n <= 1) return 1; return n * surge(n - 1); }\nint main() { std::cout << surge(5) << std::endl; return 0; }',
            lineByLine: [{ code: 'surge(5)', explanation: 'Returns 120.' }],
            expectedOutput: '120',
            howOutputIsProduced: 'Prints 120.',
          },
        ],
        practice: {
          predictOutput: {
            prompt: 'What does sumTo(3) print?',
            code: 'int sumTo(int n) { if (n <= 1) return 1; return n + sumTo(n - 1); }\nstd::cout << sumTo(3);',
            options: ['6', '3', '1'],
            correctIndex: 0,
            explanation: '3 + 2 + 1 = 6.',
          },
          fillBlank: {
            prompt: 'Complete the recursive argument in C++.',
            templateBefore: 'return n + sumTo(',
            templateAfter: ');',
            acceptedAnswers: ['n - 1', 'n-1'],
            hint: 'Subtract 1 without mutating.',
            explanation: 'n - 1 passes one smaller value.',
          },
          findError: {
            prompt: 'Why does f(5) crash here?',
            buggyCode: 'int f(int n) { if (n <= 1) return 1; return n * f(n--); }',
            options: ['n-- passes the OLD value n infinitely before decrementing', 'int cannot recurse', 'Missing semicolon'],
            correctIndex: 0,
            explanation: 'Always pass n - 1 rather than post-decrement n--.',
          },
          miniCoding: {
            prompt: 'Complete tri(int n) to return 1 + ... + n so tri(4) prints 10.',
            starterCode: '#include <iostream>\nint tri(int n) {\n    if (n <= 0) return 0;\n    return n;\n}\nint main() { std::cout << tri(4) << std::endl; return 0; }\n',
            solutionCode: '#include <iostream>\nint tri(int n) {\n    if (n <= 0) return 0;\n    return n + tri(n - 1);\n}\nint main() { std::cout << tri(4) << std::endl; return 0; }\n',
            expectedStdoutIncludes: ['10'],
            hint: 'return n + tri(n - 1);',
          },
          knowledgeCheck: {
            question: 'Where are active recursive function calls stored in memory?',
            options: ['The call stack', 'The graphics card', 'A text file'],
            correctIndex: 0,
            explanation: 'Each call pushes a frame onto the call stack.',
          },
        },
      },
    },
  },

  // =========================================================
  // LEVEL 17 — DSA: STACKS & QUEUES
  // =========================================================
  {
    id: 'w3_stacks_queues',
    worldId: 3,
    regionOrder: 17,
    conceptId: 'dsa_queues',
    requiredConcepts: ['collections', 'dsa_queues'],
    regionName: 'Chrono Nexus',
    mapCoords: { x: 78, y: 26 },
    encounterType: 'trainer',
    enemyName: 'Chronomancer Vex',
    enemyCreatureId: 'gearfin',
    enemyLevel: 17,
    enemyMaxHp: 295,
    enemyAttack: 36,
    enemyIntent: 'Turn Queue Shift (36 dmg)',
    cardUsedId: 'card_queue_haste',
    objectiveTitle: 'FIFO Turn Queue',
    objectiveDescription:
      'Process a turn queue ["Pyrokit", "Bubblix", "Vex"]: dequeue and print the FIRST creature to act ("Pyrokit")!',
    rewardXp: 310,
    rewardCoins: 160,
    python: {
      starterCode:
        'from collections import deque\n\nturn_queue = deque(["Pyrokit", "Bubblix", "Vex"])\n# Dequeue the front creature using popleft()\nfirst_actor = ""\nprint(first_actor)\n',
      solutionCode:
        'from collections import deque\n\nturn_queue = deque(["Pyrokit", "Bubblix", "Vex"])\nfirst_actor = turn_queue.popleft()\nprint(first_actor)\n',
      harnessCode: `
if len(turn_queue) != 2 or first_actor != "Pyrokit":
    print("__CQ_HARNESS__:FAIL:Dequeue the front item using turn_queue.popleft().")
else:
    print("__CQ_HARNESS__:PASS")
`,
      expectedStdoutIncludes: ['Pyrokit'],
      targetConceptPattern: 'popleft\\s*\\(',
      targetConceptName: 'O(1) deque FIFO queue',
      efficiencyTip: 'Use collections.deque and .popleft() for fast O(1) FIFO turn scheduling.',
      fieldGuide: {
        conceptTitle: 'Stacks & Queues',
        conceptTag: 'Level 17 · Stacks & Queues',
        summary:
          'A Stack is LIFO (Last-In, First-Out—like undo history). A Queue is FIFO (First-In, First-Out—like battle turn order)!',
        analogy:
          'A Queue is a ticket line where whoever arrived first acts first; a Stack is a pile of pancakes where you eat the top one first!',
        demoType: 'collection',
        syntaxTitle: 'from collections import deque\nfirst = turn_queue.popleft()',
        exampleCode: 'q = deque(["A", "B"])\nprint(q.popleft())  # "A"',
        lineByLine: [
          { code: 'deque([...])', explanation: 'Double-ended queue with O(1) popleft().' },
          { code: 'popleft()', explanation: 'Removes and returns the creature at the front of the line.' },
        ],
        knowledgeCheck: {
          question: 'Which order does a Queue follow?',
          options: ['FIFO (First-In, First-Out)', 'LIFO (Last-In, First-Out)', 'Random order'],
          correctIndex: 0,
          explanation: 'Queues process items in First-In, First-Out order.',
        },
        introduction: {
          whatIsIt:
            'Stacks (LIFO) and Queues (FIFO) are disciplined sequence structures where items enter and leave according to strict order rules.',
          whyUseIt:
            'Turn queues, undo buttons, breadth-first pathfinding, and web request buffers all rely on O(1) stacks and queues.',
          whenUseful:
            'Use a Queue for fair turn order or BFS; use a Stack for undo/redo or parenthesis matching.',
          analogy:
            'Queue = orderly arena entrance line. Stack = stack of battle cards where the newest card drawn goes on top.',
        },
        detailedExplanation: {
          steps: [
            '1. Regular Python list.pop(0) takes O(n) time because every remaining item shifts left!',
            '2. collections.deque gives O(1) .append() (add to back) and O(1) .popleft() (remove from front).',
            '3. For a Stack, plain list .append() + .pop() already runs in O(1)!',
          ],
          keyTerms: [
            { term: 'FIFO', definition: 'First-In, First-Out (Queue).' },
            { term: 'LIFO', definition: 'Last-In, First-Out (Stack).' },
            { term: 'deque', definition: 'Double-ended queue from Python’s collections module.' },
          ],
          underTheHood:
            'deque stores blocks linked at both ends so adding or removing from either end never shifts the rest of the array.',
          commonMistakes: [
            'Using list.pop(0) in large queues instead of deque.popleft().',
          ],
        },
        syntaxGuide: {
          syntaxPattern: 'from collections import deque\nq = deque(["A", "B"])\nq.append("C")\nfront = q.popleft()',
          symbolBreakdown: [
            { symbol: '.append(x)', meaning: 'Joins back of queue.' },
            { symbol: '.popleft()', meaning: 'Serves front of queue.' },
          ],
          pythonVsCppDiff: [
            'Python deque.popleft() removes AND returns the front element; C++ std::queue splits reading (front()) and removing (pop()).',
          ],
          commonSyntaxErrors: [
            'AttributeError: "list" object has no attribute "popleft" -> Wrap list in deque(...).',
          ],
        },
        workedExamples: [
          {
            tier: 'Beginner',
            title: 'LIFO Stack Undo',
            code: 'history = []\nhistory.append("Move1")\nhistory.append("Move2")\nprint("Undo:", history.pop())',
            lineByLine: [{ code: 'history.pop()', explanation: 'Pops newest move "Move2".' }],
            expectedOutput: 'Undo: Move2',
            howOutputIsProduced: 'LIFO returns the latest action.',
          },
          {
            tier: 'Intermediate',
            title: 'Rotating Turn Queue',
            code: 'from collections import deque\nq = deque(["A", "B", "C"])\nactor = q.popleft()\nq.append(actor)\nprint(list(q))',
            lineByLine: [{ code: 'q.append(actor)', explanation: 'Moves A to the back after acting!' }],
            expectedOutput: "['B', 'C', 'A']",
            howOutputIsProduced: 'Fair round-robin turn rotation.',
          },
          {
            tier: 'Battle Practical',
            title: 'Serving Front Turn Actor',
            code: 'from collections import deque\nturn_queue = deque(["Pyrokit", "Bubblix", "Vex"])\nprint(turn_queue.popleft())',
            lineByLine: [{ code: 'turn_queue.popleft()', explanation: 'Dequeues "Pyrokit".' }],
            expectedOutput: 'Pyrokit',
            howOutputIsProduced: 'Prints Pyrokit.',
          },
        ],
        practice: {
          predictOutput: {
            prompt: 'What does this code print?',
            code: 'from collections import deque\nq = deque([10, 20, 30])\nq.popleft()\nq.append(40)\nprint(q.popleft())',
            options: ['20', '10', '40'],
            correctIndex: 0,
            explanation: 'First popleft removes 10; append adds 40 at back; second popleft removes 20.',
          },
          fillBlank: {
            prompt: 'Dequeue the front item from deque q in O(1) time.',
            templateBefore: 'nxt = q.',
            templateAfter: '()',
            acceptedAnswers: ['popleft'],
            hint: 'Deque method removing from the left end.',
            explanation: 'popleft() removes and returns the front element.',
          },
          findError: {
            prompt: 'Why does q.popleft() fail below?',
            buggyCode: 'q = ["Pyrokit", "Bubblix"]\nprint(q.popleft())',
            options: ['q is a plain list, not a collections.deque', 'Strings cannot go in queues', 'Missing print'],
            correctIndex: 0,
            explanation: 'Import deque from collections and create q = deque(["Pyrokit", "Bubblix"]).',
          },
          miniCoding: {
            prompt: 'Use deque to remove "First" and print "Second" from ["First", "Second", "Third"].',
            starterCode: 'from collections import deque\nq = deque(["First", "Second", "Third"])\n# Dequeue twice or popleft and print "Second"\n',
            solutionCode: 'from collections import deque\nq = deque(["First", "Second", "Third"])\nq.popleft()\nprint(q.popleft())\n',
            expectedStdoutIncludes: ['Second'],
            hint: 'Call q.popleft() once, then print(q.popleft()).',
          },
          knowledgeCheck: {
            question: 'Which order does a Queue follow?',
            options: ['FIFO (First-In, First-Out)', 'LIFO (Last-In, First-Out)', 'Random order'],
            correctIndex: 0,
            explanation: 'Queues follow First-In, First-Out.',
          },
        },
      },
    },
    cpp: {
      starterCode:
        '#include <iostream>\n#include <queue>\n#include <string>\n\nint main() {\n    std::queue<std::string> turns;\n    turns.push("Pyrokit");\n    turns.push("Bubblix");\n    turns.push("Vex");\n\n    // Read front() and pop() the first actor\n    std::string first_actor = "";\n    std::cout << first_actor << std::endl;\n    return 0;\n}\n',
      solutionCode:
        '#include <iostream>\n#include <queue>\n#include <string>\n\nint main() {\n    std::queue<std::string> turns;\n    turns.push("Pyrokit");\n    turns.push("Bubblix");\n    turns.push("Vex");\n    std::string first_actor = turns.front();\n    turns.pop();\n    std::cout << first_actor << std::endl;\n    return 0;\n}\n',
      expectedStdoutIncludes: ['Pyrokit'],
      targetConceptPattern: 'turns\\.front\\(\\)[\\s\\S]*turns\\.pop\\(\\)',
      targetConceptName: 'std::queue FIFO operations',
      efficiencyTip: 'Call turns.front() to read the front element, then turns.pop() to remove it.',
      fieldGuide: {
        conceptTitle: 'Stacks & Queues in C++',
        conceptTag: 'Level 17 · C++ std::queue',
        summary:
          'C++ provides std::stack (top/pop) and std::queue (front/pop). Crucial rule: front() reads the element and pop() returns void!',
        analogy:
          'front() checks who is next in line; pop() opens the gate so they step into battle!',
        demoType: 'collection',
        syntaxTitle: 'std::string next = turns.front();\nturns.pop();',
        exampleCode: 'std::queue<int> q;\nq.push(10);\nint x = q.front(); q.pop();',
        lineByLine: [
          { code: 'turns.front()', explanation: 'Peeks at the oldest element.' },
          { code: 'turns.pop()', explanation: 'Removes the front element (returns void).' },
        ],
        knowledgeCheck: {
          question: 'In C++ std::queue, what does pop() return?',
          options: ['void (read with front() first, then pop())', 'The removed item', 'A vector'],
          correctIndex: 0,
          explanation: 'C++ STL separates access (front()/top()) from removal (pop()).',
        },
        introduction: {
          whatIsIt:
            'std::queue<T> and std::stack<T> wrap C++ containers to enforce strict FIFO and LIFO access in O(1) time.',
          whyUseIt:
            'Separating front()/pop() ensures exception safety and zero accidental copies in C++.',
          whenUseful:
            'Scheduling battle turns, BFS traversal, undo stacks.',
          analogy:
            'Look at the ticket (front()), then tear it off (pop()).',
        },
        detailedExplanation: {
          steps: [
            '1. Include <queue> (or <stack>).',
            '2. Enqueue with turns.push(item).',
            '3. Check !turns.empty() before calling front() and pop().',
          ],
          keyTerms: [
            { term: 'std::queue<T>', definition: 'FIFO container adapter from <queue>.' },
            { term: 'front() / pop()', definition: 'Two-step dequeue pattern in C++.' },
          ],
          underTheHood:
            'std::queue wraps std::deque internally so push and pop are both O(1).',
          commonMistakes: [
            'Writing auto x = q.pop(); — pop() returns void!',
          ],
        },
        syntaxGuide: {
          syntaxPattern: 'std::queue<std::string> q;\nq.push("A");\nauto x = q.front();\nq.pop();',
          symbolBreakdown: [
            { symbol: 'q.empty()', meaning: 'Returns true when queue has 0 items.' },
          ],
          pythonVsCppDiff: [
            'Python popleft() returns the item; C++ pop() returns void.',
          ],
          commonSyntaxErrors: [
            'error: variable has incomplete type "void" -> Read front() before pop().',
          ],
        },
        workedExamples: [
          {
            tier: 'Beginner',
            title: 'LIFO std::stack',
            code: '#include <iostream>\n#include <stack>\nint main() { std::stack<int> s; s.push(1); s.push(2); std::cout << s.top() << std::endl; s.pop(); return 0; }',
            lineByLine: [{ code: 's.top()', explanation: 'Reads top element 2.' }],
            expectedOutput: '2',
            howOutputIsProduced: 'Prints 2.',
          },
          {
            tier: 'Intermediate',
            title: 'Rotating Turn Queue',
            code: '#include <iostream>\n#include <queue>\n#include <string>\nint main() { std::queue<std::string> q; q.push("A"); q.push("B"); auto first = q.front(); q.pop(); q.push(first); std::cout << q.front() << std::endl; return 0; }',
            lineByLine: [{ code: 'q.push(first);', explanation: 'Moves A to back so B is now front.' }],
            expectedOutput: 'B',
            howOutputIsProduced: 'Prints B.',
          },
          {
            tier: 'Battle Practical',
            title: 'Serving Front Turn Actor',
            code: '#include <iostream>\n#include <queue>\n#include <string>\nint main() { std::queue<std::string> turns; turns.push("Pyrokit"); turns.push("Bubblix"); std::string first = turns.front(); turns.pop(); std::cout << first << std::endl; return 0; }',
            lineByLine: [{ code: 'turns.front(); turns.pop();', explanation: 'Reads and removes Pyrokit.' }],
            expectedOutput: 'Pyrokit',
            howOutputIsProduced: 'Prints Pyrokit.',
          },
        ],
        practice: {
          predictOutput: {
            prompt: 'What does this C++ code output?',
            code: 'std::queue<int> q; q.push(10); q.push(20); q.pop(); std::cout << q.front();',
            options: ['20', '10', 'Error'],
            correctIndex: 0,
            explanation: 'pop() drops 10, leaving 20 at the front.',
          },
          fillBlank: {
            prompt: 'Read the oldest element at the front of std::queue q.',
            templateBefore: 'int nxt = q.',
            templateAfter: '();',
            acceptedAnswers: ['front'],
            hint: 'Method reading the front without removing it.',
            explanation: 'q.front() accesses the next element in std::queue.',
          },
          findError: {
            prompt: 'Why will this fail to compile?',
            buggyCode: 'std::string x = q.pop();',
            options: ['pop() returns void; use q.front() first then q.pop()', 'Missing push', 'std::string cannot be copied'],
            correctIndex: 0,
            explanation: 'Read q.front() first, then call q.pop();.',
          },
          miniCoding: {
            prompt: 'Dequeue "First" so "Second" prints from turns.',
            starterCode: '#include <iostream>\n#include <queue>\n#include <string>\nint main() {\n    std::queue<std::string> q;\n    q.push("First"); q.push("Second"); q.push("Third");\n    // Remove First and print Second\n    return 0;\n}\n',
            solutionCode: '#include <iostream>\n#include <queue>\n#include <string>\nint main() {\n    std::queue<std::string> q;\n    q.push("First"); q.push("Second"); q.push("Third");\n    q.pop();\n    std::cout << q.front() << std::endl;\n    return 0;\n}\n',
            expectedStdoutIncludes: ['Second'],
            hint: 'Call q.pop(); then print q.front().',
          },
          knowledgeCheck: {
            question: 'In C++ std::queue, what does pop() return?',
            options: ['void (read with front() first, then pop())', 'The removed item', 'A vector'],
            correctIndex: 0,
            explanation: 'front() reads and pop() removes.',
          },
        },
      },
    },
  },

  // =========================================================
  // LEVEL 18 — DSA: GRAPHS & BFS (GAME FINALE)
  // =========================================================
  {
    id: 'w3_graphs_trees',
    worldId: 3,
    regionOrder: 18,
    conceptId: 'dsa_graphs',
    requiredConcepts: ['collections', 'dsa_queues', 'dsa_graphs'],
    regionName: 'Heart of the Frontier',
    mapCoords: { x: 88, y: 15 },
    encounterType: 'boss',
    enemyName: 'Boss Crystal Leviathan',
    enemyCreatureId: 'crystalis',
    enemyLevel: 18,
    enemyMaxHp: 340,
    enemyAttack: 40,
    enemyIntent: 'Singularity Beam (40 dmg)',
    cardUsedId: 'card_graph_nova',
    objectiveTitle: 'BFS Graph Pathfinding Finale',
    objectiveDescription:
      'Traverse the crystal cavern graph from "Gate" to "Core" using Breadth-First Search (BFS) and print the shortest step count (3)!',
    rewardXp: 400,
    rewardCoins: 250,
    unlockCardId: 'card_graph_nova',
    unlockAchievementId: 'ach_algorithm_champion',
    python: {
      starterCode:
        'from collections import deque\n\ngraph = {\n    "Gate": ["Hall", "Crypt"],\n    "Hall": ["Bridge"],\n    "Crypt": ["Bridge"],\n    "Bridge": ["Core"],\n    "Core": []\n}\n\ndef shortest_steps(start, goal):\n    q = deque([(start, 0)])\n    visited = {start}\n    while q:\n        node, dist = q.popleft()\n        if node == goal:\n            return dist\n        for nxt in graph[node]:\n            if nxt not in visited:\n                # Mark visited and append (nxt, dist + 1) to q\n                pass\n    return -1\n\nprint(shortest_steps("Gate", "Core"))\n',
      solutionCode:
        'from collections import deque\n\ngraph = {\n    "Gate": ["Hall", "Crypt"],\n    "Hall": ["Bridge"],\n    "Crypt": ["Bridge"],\n    "Bridge": ["Core"],\n    "Core": []\n}\n\ndef shortest_steps(start, goal):\n    q = deque([(start, 0)])\n    visited = {start}\n    while q:\n        node, dist = q.popleft()\n        if node == goal:\n            return dist\n        for nxt in graph[node]:\n            if nxt not in visited:\n                visited.add(nxt)\n                q.append((nxt, dist + 1))\n    return -1\n\nprint(shortest_steps("Gate", "Core"))\n',
      harnessCode: `
if shortest_steps("Gate", "Core") != 3 or shortest_steps("Hall", "Core") != 2:
    print("__CQ_HARNESS__:FAIL:BFS should return 3 from Gate->Core and 2 from Hall->Core.")
else:
    print("__CQ_HARNESS__:PASS")
`,
      expectedStdoutIncludes: ['3'],
      targetConceptPattern: 'visited\\.add\\(.*\\)[\\s\\S]*q\\.append\\(',
      targetConceptName: 'Breadth-First Search (BFS) on graph',
      efficiencyTip: 'Mark visited.add(nxt) right when enqueueing (nxt, dist + 1) so no node gets queued twice.',
      fieldGuide: {
        conceptTitle: 'Trees & Graphs (Breadth-First Search)',
        conceptTag: 'Level 18 · Graphs & BFS',
        summary:
          'Graphs represent connected networks (rooms, roads, worlds). Breadth-First Search (BFS) uses a Queue + visited Set to find the guaranteed shortest path!',
        analogy:
          'Dropping a stone into calm water: ripples spread 1 step, 2 steps, 3 steps out—the very first ripple touching Core found the shortest route!',
        demoType: 'algorithm',
        syntaxTitle: 'visited.add(nxt)\nq.append((nxt, dist + 1))',
        exampleCode: 'q = deque([("Gate", 0)])',
        lineByLine: [
          { code: 'visited.add(nxt)', explanation: 'Marks room explored so we never loop endlessly.' },
          { code: 'q.append((nxt, dist + 1))', explanation: 'Enqueues neighbor at +1 step distance.' },
        ],
        knowledgeCheck: {
          question: 'Why does BFS use a Queue instead of a Stack?',
          options: ['To explore closer nodes layer-by-layer and guarantee shortest paths', 'Because queues sort strings', 'To skip neighbors'],
          correctIndex: 0,
          explanation: 'FIFO order explores distance d completely before d + 1, guaranteeing shortest unweighted paths.',
        },
        introduction: {
          whatIsIt:
            'A Graph consists of Nodes (vertices) connected by Edges. Breadth-First Search (BFS) explores a graph ring-by-ring outward from a start node.',
          whyUseIt:
            'Every GPS navigation app, dungeon pathfinder, and social network degree-checker builds on graph traversal!',
          whenUseful:
            'Finding shortest paths in unweighted maps, mazes, and networks.',
          analogy:
            'Exploring a crystal cavern with glowing breadcrumbs (visited) and a scouting queue.',
        },
        detailedExplanation: {
          steps: [
            '1. Represent the graph with an Adjacency List dictionary: {"Gate": ["Hall", "Crypt"]}.',
            '2. Start a deque with (start, 0) and a visited set containing {start}.',
            '3. Pop (node, dist) from the left. If node == goal, return dist!',
            '4. For each unvisited neighbor nxt, mark visited.add(nxt) IMMEDIATELY and append (nxt, dist + 1).',
          ],
          keyTerms: [
            { term: 'Adjacency List', definition: 'Mapping each node to a list of its connected neighbors.' },
            { term: 'Visited Set', definition: 'O(1) lookup set preventing cycles and duplicate work.' },
            { term: 'O(V + E)', definition: 'BFS visits each Vertex and Edge at most once.' },
          ],
          underTheHood:
            'Marking visited AT enqueue time (not dequeue time) stops two neighbors from pushing the same shared node ("Bridge") twice!',
          commonMistakes: [
            'Forgetting visited causes infinite loops if rooms connect in a cycle.',
          ],
        },
        syntaxGuide: {
          syntaxPattern: 'while q:\n    node, d = q.popleft()\n    if node == goal: return d\n    for nxt in graph[node]:\n        if nxt not in visited:\n            visited.add(nxt)\n            q.append((nxt, d + 1))',
          symbolBreakdown: [
            { symbol: 'visited = {start}', meaning: 'Set literal containing start.' },
          ],
          pythonVsCppDiff: [
            'Python uses dict + deque + set; C++ uses std::map<string, vector<string>> + queue + set.',
          ],
          commonSyntaxErrors: [
            'Using [] instead of set {} makes "in visited" O(n) instead of O(1).',
          ],
        },
        workedExamples: [
          {
            tier: 'Beginner',
            title: 'Reading Neighbors in an Adjacency List',
            code: 'graph = {"A": ["B", "C"], "B": [], "C": []}\nprint(graph["A"])',
            lineByLine: [{ code: 'graph["A"]', explanation: 'Lists rooms reachable in 1 step from A.' }],
            expectedOutput: "['B', 'C']",
            howOutputIsProduced: 'Prints neighbors of A.',
          },
          {
            tier: 'Intermediate',
            title: 'Cycle-Safe Visited Set',
            code: 'visited = {"Gate"}\nif "Hall" not in visited:\n    visited.add("Hall")\nprint(len(visited))',
            lineByLine: [{ code: 'visited.add("Hall")', explanation: 'Tracks explored nodes in O(1).' }],
            expectedOutput: '2',
            howOutputIsProduced: 'Prints 2.',
          },
          {
            tier: 'Battle Practical',
            title: 'BFS Gate -> Core (3 Steps)',
            code: 'from collections import deque\ngraph = {"Gate": ["Hall", "Crypt"], "Hall": ["Bridge"], "Crypt": ["Bridge"], "Bridge": ["Core"], "Core": []}\ndef shortest(s, g):\n    q = deque([(s, 0)]); vis = {s}\n    while q:\n        u, d = q.popleft()\n        if u == g: return d\n        for v in graph[u]:\n            if v not in vis: vis.add(v); q.append((v, d + 1))\n    return -1\nprint(shortest("Gate", "Core"))',
            lineByLine: [{ code: 'Gate(0) -> Hall/Crypt(1) -> Bridge(2) -> Core(3)', explanation: 'Shortest route is 3 steps.' }],
            expectedOutput: '3',
            howOutputIsProduced: 'Prints 3.',
          },
        ],
        practice: {
          predictOutput: {
            prompt: 'In Gate->Hall->Bridge->Core, what distance d is stored when Bridge enters the queue?',
            code: 'Gate is at d = 0 -> Hall at d = 1 -> Bridge at d = ?',
            options: ['2', '1', '3'],
            correctIndex: 0,
            explanation: 'Gate (0) -> Hall (1) -> Bridge (2) -> Core (3).',
          },
          fillBlank: {
            prompt: 'Record nxt in the visited set before enqueueing it.',
            templateBefore: 'visited.',
            templateAfter: '(nxt)',
            acceptedAnswers: ['add'],
            hint: 'Set insertion method in Python.',
            explanation: 'visited.add(nxt) marks nxt as discovered.',
          },
          findError: {
            prompt: 'What happens if you omit the visited check in a cyclic graph A <-> B?',
            buggyCode: 'for nxt in graph[node]:\n    q.append((nxt, dist + 1))',
            options: ['BFS loops forever bouncing between A and B', 'Graph sorts itself', 'Returns -1 immediately'],
            correctIndex: 0,
            explanation: 'Without visited tracking, cycles cause infinite re-queueing.',
          },
          miniCoding: {
            prompt: 'Complete the BFS to print shortest steps from "S" to "E" -> 2.',
            starterCode: 'from collections import deque\ng = {"S": ["M"], "M": ["E"], "E": []}\nq = deque([("S", 0)])\nvis = {"S"}\nwhile q:\n    u, d = q.popleft()\n    if u == "E":\n        print(d)\n        break\n    for v in g[u]:\n        if v not in vis:\n            # Add v to vis and q\n            pass\n',
            solutionCode: 'from collections import deque\ng = {"S": ["M"], "M": ["E"], "E": []}\nq = deque([("S", 0)])\nvis = {"S"}\nwhile q:\n    u, d = q.popleft()\n    if u == "E":\n        print(d)\n        break\n    for v in g[u]:\n        if v not in vis:\n            vis.add(v)\n            q.append((v, d + 1))\n',
            expectedStdoutIncludes: ['2'],
            hint: 'vis.add(v) and q.append((v, d + 1)).',
          },
          knowledgeCheck: {
            question: 'Why does BFS use a Queue instead of a Stack?',
            options: ['To explore closer nodes layer-by-layer and guarantee shortest paths', 'Because queues sort strings', 'To skip neighbors'],
            correctIndex: 0,
            explanation: 'Queues ensure nodes at distance d are explored before d + 1.',
          },
        },
      },
    },
    cpp: {
      starterCode:
        '#include <iostream>\n#include <map>\n#include <vector>\n#include <queue>\n#include <set>\n#include <string>\n\nint main() {\n    std::map<std::string, std::vector<std::string>> graph = {\n        {"Gate", {"Hall", "Crypt"}},\n        {"Hall", {"Bridge"}},\n        {"Crypt", {"Bridge"}},\n        {"Bridge", {"Core"}},\n        {"Core", {}}\n    };\n\n    std::queue<std::pair<std::string, int>> q;\n    std::set<std::string> visited;\n    q.push({"Gate", 0});\n    visited.insert("Gate");\n\n    int answer = -1;\n    while (!q.empty()) {\n        auto [node, dist] = q.front();\n        q.pop();\n        if (node == "Core") { answer = dist; break; }\n        for (const auto& nxt : graph[node]) {\n            if (!visited.count(nxt)) {\n                // Insert into visited and push {nxt, dist + 1}\n            }\n        }\n    }\n    std::cout << answer << std::endl;\n    return 0;\n}\n',
      solutionCode:
        '#include <iostream>\n#include <map>\n#include <vector>\n#include <queue>\n#include <set>\n#include <string>\n\nint main() {\n    std::map<std::string, std::vector<std::string>> graph = {\n        {"Gate", {"Hall", "Crypt"}},\n        {"Hall", {"Bridge"}},\n        {"Crypt", {"Bridge"}},\n        {"Bridge", {"Core"}},\n        {"Core", {}}\n    };\n\n    std::queue<std::pair<std::string, int>> q;\n    std::set<std::string> visited;\n    q.push({"Gate", 0});\n    visited.insert("Gate");\n\n    int answer = -1;\n    while (!q.empty()) {\n        auto [node, dist] = q.front();\n        q.pop();\n        if (node == "Core") { answer = dist; break; }\n        for (const auto& nxt : graph[node]) {\n            if (!visited.count(nxt)) {\n                visited.insert(nxt);\n                q.push({nxt, dist + 1});\n            }\n        }\n    }\n    std::cout << answer << std::endl;\n    return 0;\n}\n',
      expectedStdoutIncludes: ['3'],
      targetConceptPattern: 'visited\\.insert\\([\\s\\S]*q\\.push\\(',
      targetConceptName: 'C++ BFS graph traversal',
      efficiencyTip: 'Call visited.insert(nxt); and q.push({nxt, dist + 1}); inside the unvisited check.',
      fieldGuide: {
        conceptTitle: 'Graphs & BFS in C++',
        conceptTag: 'Level 18 · C++ Graph Traversal',
        summary:
          'Combine std::map adjacency lists, std::set for visited tracking, and std::queue for fast O(V + E) shortest-path BFS.',
        analogy:
          'Your cavern map is an adjacency list; visited.insert() drops a glowing rune in every visited room!',
        demoType: 'algorithm',
        syntaxTitle: 'visited.insert(nxt);\nq.push({nxt, dist + 1});',
        exampleCode: 'auto [node, dist] = q.front();',
        lineByLine: [
          { code: 'visited.insert(nxt);', explanation: 'Marks nxt explored.' },
          { code: 'q.push({nxt, dist + 1});', explanation: 'Queues neighbor with incremented distance.' },
        ],
        knowledgeCheck: {
          question: 'Why track visited nodes during graph BFS?',
          options: ['To avoid revisiting rooms in cycles forever', 'To sort the map', 'To shrink integers'],
          correctIndex: 0,
          explanation: 'Visited tracking prevents infinite loops on cyclic graphs.',
        },
        introduction: {
          whatIsIt:
            'C++ BFS pairs STL containers (std::map, std::vector, std::queue, std::set) to find shortest paths across graphs.',
          whyUseIt:
            'Competitive programmers and game AI engines use this exact STL BFS pattern daily.',
          whenUseful:
            'Shortest paths on grids, state graphs, and dungeon rooms.',
          analogy:
            'An expanding wave across rooms tracked cleanly with STL containers.',
        },
        detailedExplanation: {
          steps: [
            '1. Store edges in std::map<std::string, std::vector<std::string>> graph.',
            '2. Use C++17 structured bindings auto [node, dist] = q.front(); to unpack pairs cleanly.',
            '3. Check !visited.count(nxt), then insert and push.',
          ],
          keyTerms: [
            { term: 'std::set<T>', definition: 'Ordered unique set supporting count() and insert().' },
            { term: 'Structured Binding', definition: 'auto [a, b] = pair; unpacks pairs cleanly in C++17+.' },
          ],
          underTheHood:
            'Each vertex enters the queue at most once, ensuring bounded runtime.',
          commonMistakes: [
            'Forgetting q.pop() after q.front() causes an infinite loop.',
          ],
        },
        syntaxGuide: {
          syntaxPattern: 'if (!visited.count(nxt)) {\n    visited.insert(nxt);\n    q.push({nxt, dist + 1});\n}',
          symbolBreakdown: [
            { symbol: '!visited.count(nxt)', meaning: 'True when nxt has not been visited yet.' },
          ],
          pythonVsCppDiff: [
            'C++ uses std::set::insert / count; Python uses set.add / in.',
          ],
          commonSyntaxErrors: [
            'Forgetting #include <set> or #include <queue>.',
          ],
        },
        workedExamples: [
          {
            tier: 'Beginner',
            title: 'Adjacency List Lookup',
            code: '#include <iostream>\n#include <map>\n#include <vector>\n#include <string>\nint main() { std::map<std::string, std::vector<std::string>> g = {{"A", {"B", "C"}}}; std::cout << g["A"].size() << std::endl; return 0; }',
            lineByLine: [{ code: 'g["A"].size()', explanation: 'Prints 2 neighbors.' }],
            expectedOutput: '2',
            howOutputIsProduced: 'Prints 2.',
          },
          {
            tier: 'Intermediate',
            title: 'Visited Set Check',
            code: '#include <iostream>\n#include <set>\n#include <string>\nint main() { std::set<std::string> v = {"Gate"}; v.insert("Hall"); std::cout << v.count("Hall") << std::endl; return 0; }',
            lineByLine: [{ code: 'v.count("Hall")', explanation: 'Returns 1 when present.' }],
            expectedOutput: '1',
            howOutputIsProduced: 'Prints 1.',
          },
          {
            tier: 'Battle Practical',
            title: 'Gate to Core Shortest Path',
            code: '#include <iostream>\n#include <map>\n#include <vector>\n#include <queue>\n#include <set>\n#include <string>\nint main() {\n    std::map<std::string, std::vector<std::string>> g = {{"Gate", {"Hall"}}, {"Hall", {"Bridge"}}, {"Bridge", {"Core"}}};\n    std::queue<std::pair<std::string, int>> q; std::set<std::string> vis;\n    q.push({"Gate", 0}); vis.insert("Gate");\n    while (!q.empty()) {\n        auto [u, d] = q.front(); q.pop();\n        if (u == "Core") { std::cout << d << std::endl; break; }\n        for (const auto& nx : g[u]) if (!vis.count(nx)) { vis.insert(nx); q.push({nx, d + 1}); }\n    }\n    return 0;\n}',
            lineByLine: [{ code: 'std::cout << d', explanation: 'Prints 3.' }],
            expectedOutput: '3',
            howOutputIsProduced: 'Prints 3.',
          },
        ],
        practice: {
          predictOutput: {
            prompt: 'What does vis.count("Core") return if "Core" is NOT in std::set vis?',
            code: 'std::set<std::string> vis = {"Gate"};\nstd::cout << vis.count("Core");',
            options: ['0', '-1', '1'],
            correctIndex: 0,
            explanation: 'std::set::count returns 0 when absent and 1 when present.',
          },
          fillBlank: {
            prompt: 'Insert nxt into std::set<std::string> visited.',
            templateBefore: 'visited.',
            templateAfter: '(nxt);',
            acceptedAnswers: ['insert'],
            hint: '6-letter std::set method.',
            explanation: 'visited.insert(nxt); adds nxt to the set.',
          },
          findError: {
            prompt: 'Why will this BFS loop hang forever?',
            buggyCode: 'while (!q.empty()) {\n    auto [u, d] = q.front();\n    if (u == "Core") break;\n}',
            options: ['Missing q.pop(); after q.front()', 'std::queue cannot hold pairs', 'Missing return -1'],
            correctIndex: 0,
            explanation: 'Always call q.pop(); after reading q.front().',
          },
          miniCoding: {
            prompt: 'Finish the BFS loop to print shortest steps from "S" to "E" -> 2.',
            starterCode: '#include <iostream>\n#include <map>\n#include <vector>\n#include <queue>\n#include <set>\n#include <string>\nint main() {\n    std::map<std::string, std::vector<std::string>> g = {{"S", {"M"}}, {"M", {"E"}}, {"E", {}}};\n    std::queue<std::pair<std::string, int>> q;\n    std::set<std::string> vis;\n    q.push({"S", 0}); vis.insert("S");\n    while (!q.empty()) {\n        auto [u, d] = q.front(); q.pop();\n        if (u == "E") { std::cout << d << std::endl; break; }\n        for (const auto& v : g[u]) {\n            if (!vis.count(v)) {\n                // Add vis.insert and q.push\n            }\n        }\n    }\n    return 0;\n}\n',
            solutionCode: '#include <iostream>\n#include <map>\n#include <vector>\n#include <queue>\n#include <set>\n#include <string>\nint main() {\n    std::map<std::string, std::vector<std::string>> g = {{"S", {"M"}}, {"M", {"E"}}, {"E", {}}};\n    std::queue<std::pair<std::string, int>> q;\n    std::set<std::string> vis;\n    q.push({"S", 0}); vis.insert("S");\n    while (!q.empty()) {\n        auto [u, d] = q.front(); q.pop();\n        if (u == "E") { std::cout << d << std::endl; break; }\n        for (const auto& v : g[u]) {\n            if (!vis.count(v)) {\n                vis.insert(v);\n                q.push({v, d + 1});\n            }\n        }\n    }\n    return 0;\n}\n',
            expectedStdoutIncludes: ['2'],
            hint: 'vis.insert(v); q.push({v, d + 1});',
          },
          knowledgeCheck: {
            question: 'Why track visited nodes during graph BFS?',
            options: ['To avoid revisiting rooms in cycles forever', 'To sort the map', 'To shrink integers'],
            correctIndex: 0,
            explanation: 'Visited tracking prevents infinite loops.',
          },
        },
      },
    },
  },
];
