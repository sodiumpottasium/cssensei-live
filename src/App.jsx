import React, { useState, useEffect, useRef, useMemo } from "react";
import {
  Terminal,
  MessageSquare,
  FlaskConical,
  Zap,
  Download,
  RotateCcw,
  PanelLeft,
  Search,
  CheckCircle2,
  Circle,
  Sparkles,
  Copy,
  Send,
  Boxes,
  Cpu,
  HardDrive,
  Network,
  X,
  Flame,
  Trophy,
  Swords,
  Eye,
  GraduationCap,
  Calendar,
  Save,
  Volume2,
  Square,
  GitFork,
  BarChart3,
  User,
  Cloud,
  Lock,
  LogOut,
  RefreshCw
} from "lucide-react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from "recharts";

const TIERS = ["All", "Beginner", "Intermediate", "Advanced", "Expert"];
const MONTHS = ["All", "Month 1", "Month 2", "Month 3"];

const TIER_BADGE = {
  Beginner: "bg-emerald-500/10 text-emerald-300 border-emerald-500/25 rounded-full",
  Intermediate: "bg-sky-500/10 text-sky-300 border-sky-500/25 rounded-full",
  Advanced: "bg-amber-500/10 text-amber-300 border-amber-500/25 rounded-full",
  Expert: "bg-rose-500/10 text-rose-300 border-rose-500/25 rounded-full"
};

const CURRICULUM = [
  // MONTH 1: WEEKS 1-4
  {
    month: "Month 1",
    category: "Week 1: Bits, Memory & Big-O",
    icon: "boxes",
    topics: [
      {
        id: "binary-logic",
        tier: "Beginner",
        visualType: "binary",
        title: "Binary & Logic Gates",
        summary: "How 0s and 1s represent numbers, text, and CPU decisions.",
        explanation:
          "Computers store everything as **bits** (`0` or `1`). Eight bits form a **byte** (`0`–`255`).\n\n**Logic gates** (`AND`, `OR`, `XOR`, `NOT`) combine bits to perform arithmetic and comparisons inside the CPU.",
        analogy:
          "Eight light switches in a row—each switch doubles the value of the one to its right (1, 2, 4, 8, 16, 32, 64, 128).",
        complexity: "1 Byte = 8 Bits (2⁸ = 256 states) • Bitwise ops: O(1) CPU cycle",
        codeLang: "Python",
        code: `a, b = 0b1010, 0b1100  # 10 and 12
print(bin(a & b))  # AND -> 0b1000 (8)
print(bin(a | b))  # OR  -> 0b1110 (14)
print(bin(a ^ b))  # XOR -> 0b0110 (6)`
      },
      {
        id: "ram-pointers",
        tier: "Beginner",
        visualType: "pointers",
        title: "Variables, RAM & Pointers",
        summary: "Memory addresses, stack vs heap, and references.",
        explanation:
          "RAM is a giant array of numbered bytes. A **variable** stores a value at an address; a **pointer** stores the *address* of another variable.\n\n**Stack** memory is fast and auto-freed on function return; **Heap** memory holds dynamic objects.",
        analogy:
          "A value is the house itself; a pointer is a sticky note with the house's street address written on it.",
        complexity: "Dereference: O(1) • Stack alloc: O(1) • Heap alloc: O(1) amortized",
        codeLang: "C",
        code: `int x = 42;       // stored at e.g. 0x100
int *ptr = &x;    // ptr holds 0x100
*ptr = 99;        // mutates x through address`
      },
      {
        id: "big-o",
        tier: "Beginner",
        visualType: "bigo",
        title: "Big-O Complexity",
        summary: "Measuring how runtime and memory scale with input size n.",
        explanation:
          "**Big-O notation** measures how operations grow as input size `n` scales, keeping only the dominant term.\n\nHierarchy (fastest → slowest): `O(1)` < `O(log n)` < `O(n)` < `O(n log n)` < `O(n²)` < `O(2ⁿ)`.",
        analogy:
          "Emailing a message takes O(1) regardless of distance; walking house-to-house takes O(n).",
        complexity: "Drop constants: O(2n + 5) → O(n) | Dominant term: O(n² + n) → O(n²)",
        codeLang: "Python",
        code: `def get_first(arr): return arr[0]      # O(1)
def find_max(arr): return max(arr)       # O(n)
def pairs(arr):                          # O(n^2)
    return [(x, y) for x in arr for y in arr]`
      }
    ]
  },
  {
    month: "Month 1",
    category: "Week 2: Linear Data Structures",
    icon: "boxes",
    topics: [
      {
        id: "dynamic-arrays",
        tier: "Beginner",
        visualType: "bsearch",
        title: "Arrays & Dynamic Resizing",
        summary: "Contiguous memory indexing and amortized O(1) append.",
        explanation:
          "**Arrays** store elements side-by-side in memory, giving **O(1)** instant index access (`arr[i]`).\n\n**Dynamic Arrays** (Python `list`, JS `Array`) double capacity when full, making `append()` **O(1) amortized**.",
        analogy:
          "Booking a row of movie seats together—if a friend joins and the row is full, you move the whole group to a row twice as wide.",
        complexity: "Index: O(1) | Append: O(1) amortized | Insert/Delete middle: O(n)",
        codeLang: "Python",
        code: `arr = [10, 20, 30]
arr.append(40)     # O(1) amortized
x = arr[2]         # O(1) direct offset
arr.insert(0, 5)   # O(n) shifts all elements right`
      },
      {
        id: "arrays-hashmaps",
        tier: "Beginner",
        visualType: "hashmap",
        title: "Hash Maps & Collisions",
        summary: "O(1) average key-value lookups via hash functions.",
        explanation:
          "**Hash Maps** pass a key through a **hash function** to jump straight to a bucket index in **O(1)** average time.\n\nWhen two keys hash to the same bucket (**collision**), chaining (linked lists) or open addressing resolves it.",
        analogy:
          "A coat check that turns your name into a locker number automatically.",
        complexity: "Lookup/Insert/Delete: O(1) avg, O(n) worst case",
        codeLang: "Python",
        code: `def two_sum(nums, target):
    seen = {}
    for i, num in enumerate(nums):
        if target - num in seen:
            return [seen[target - num], i]
        seen[num] = i
    return []`
      },
      {
        id: "stacks-queues",
        tier: "Beginner",
        visualType: "stackqueue",
        title: "Stacks, Queues & Deques",
        summary: "LIFO vs FIFO ordering for undo, parsing, and scheduling.",
        explanation:
          "**Stack (LIFO)**: Last-In, First-Out (`push`/`pop`). Powers function call stacks, undo history, and bracket matching.\n\n**Queue (FIFO)**: First-In, First-Out (`enqueue`/`dequeue`). Powers task schedulers and BFS.",
        analogy:
          "A stack is a pile of plates (take from the top). A queue is a coffee shop line (first in, first served).",
        complexity: "Push / Pop / Enqueue / Dequeue (with deque): O(1)",
        codeLang: "Python",
        code: `from collections import deque
stack = []
stack.append("A"); stack.pop()  # LIFO -> "A"

queue = deque()
queue.append("A"); queue.append("B")
first = queue.popleft()         # FIFO -> "A"`
      }
    ]
  },
  {
    month: "Month 1",
    category: "Week 3: Pointers, Search & Recursion",
    icon: "cpu",
    topics: [
      {
        id: "linked-lists",
        tier: "Intermediate",
        visualType: "linkedlist",
        title: "Singly & Doubly Linked Lists",
        summary: "Pointer-based nodes enabling O(1) head/tail mutations.",
        explanation:
          "A **Linked List** chains nodes where each node stores a value and a `next` pointer.\n\n**Doubly Linked Lists** add `prev` pointers, enabling **O(1)** removal of any known node (key to **LRU Caches**).",
        analogy:
          "A scavenger hunt where each clue holds the address of the next clue.",
        complexity: "Access: O(n) | Prepend: O(1) | Delete known node: O(1)",
        codeLang: "Python",
        code: `def reverse_list(head):
    prev, curr = None, head
    while curr:
        nxt = curr.next
        curr.next = prev
        prev = curr
        curr = nxt
    return prev`
      },
      {
        id: "binary-search",
        tier: "Beginner",
        visualType: "bsearch",
        title: "Binary Search & Two Pointers",
        summary: "Halving a sorted search space on every step in O(log n).",
        explanation:
          "**Binary Search** checks the midpoint `mid` of a **sorted** array and discards half the elements each step.\n\nSearching 1,000,000 items takes at most **20 comparisons**.",
        analogy:
          "Guessing a number between 1 and 100 by always guessing the middle (50, then 25 or 75...).",
        complexity: "Time: O(log n) | Space: O(1) iterative",
        codeLang: "Python",
        code: `def binary_search(nums, target):
    lo, hi = 0, len(nums) - 1
    while lo <= hi:
        mid = lo + (hi - lo) // 2
        if nums[mid] == target: return mid
        elif nums[mid] < target: lo = mid + 1
        else: hi = mid - 1
    return -1`
      },
      {
        id: "recursion-basics",
        tier: "Intermediate",
        visualType: "dp",
        title: "Recursion & Call Stacks",
        summary: "Solving problems by reducing them to smaller base cases.",
        explanation:
          "**Recursion** solves a problem by calling itself on smaller inputs until hitting a **base case**.\n\nEach call pushes a frame onto the **Call Stack**; forgetting a base case causes a **Stack Overflow**.",
        analogy:
          "Russian nesting dolls—you keep opening smaller dolls until you reach the solid center doll (base case).",
        complexity: "Space: O(depth) call stack frames",
        codeLang: "Python",
        code: `def factorial(n):
    if n <= 1:          # Base case
        return 1
    return n * factorial(n - 1)`
      }
    ]
  },
  {
    month: "Month 1",
    category: "Week 4: Sorting & Divide-and-Conquer",
    icon: "cpu",
    topics: [
      {
        id: "elementary-sorts",
        tier: "Beginner",
        visualType: "sorting",
        title: "Bubble, Selection & Insertion Sort",
        summary: "Quadratic O(n²) sorts and when Insertion Sort shines.",
        explanation:
          "Quadratic sorts compare adjacent or minimum elements in nested loops (**O(n²)**).\n\n**Insertion Sort** runs in **O(n)** on nearly sorted data and is used inside hybrid sorts like Timsort for small subarrays.",
        analogy:
          "Insertion sort is how you sort a hand of playing cards—picking one card at a time and sliding it into place.",
        complexity: "Bubble/Selection: O(n²) | Insertion: O(n²) worst, O(n) nearly sorted",
        codeLang: "Python",
        code: `def insertion_sort(arr):
    for i in range(1, len(arr)):
        key, j = arr[i], i - 1
        while j >= 0 and arr[j] > key:
            arr[j + 1] = arr[j]
            j -= 1
        arr[j + 1] = key`
      },
      {
        id: "merge-sort",
        tier: "Intermediate",
        visualType: "sorting",
        title: "Merge Sort & Divide-and-Conquer",
        summary: "Guaranteed O(n log n) stable sorting by splitting and merging.",
        explanation:
          "**Merge Sort** recursively splits an array in half until size 1, then **merges** sorted halves in linear time.\n\nIt guarantees **O(n log n)** worst-case performance and preserves equal-element order (**stable**).",
        analogy:
          "Splitting a shuffled deck into single cards, then zipping sorted pairs into sorted fours, eights, and the full deck.",
        complexity: "Time: O(n log n) always | Space: O(n) auxiliary",
        codeLang: "Python",
        code: `def merge_sort(arr):
    if len(arr) <= 1: return arr
    mid = len(arr) // 2
    left = merge_sort(arr[:mid])
    right = merge_sort(arr[mid:])
    return merge(left, right)`
      },
      {
        id: "quick-sort",
        tier: "Intermediate",
        visualType: "sorting",
        title: "Quick Sort & Partitioning",
        summary: "In-place O(n log n) average sorting around a pivot.",
        explanation:
          "**Quick Sort** picks a **pivot**, partitions smaller items left and larger items right, and recurses.\n\nIt's **in-place** (O(log n) stack) and cache-friendly, though bad pivots degrade to **O(n²)**.",
        analogy:
          "Picking a median-height person in a line and asking everyone shorter to step left and taller to step right.",
        complexity: "Time: O(n log n) avg, O(n²) worst | Space: O(log n) stack",
        codeLang: "Python",
        code: `def quicksort(arr):
    if len(arr) <= 1: return arr
    pivot = arr[len(arr) // 2]
    left = [x for x in arr if x < pivot]
    mid  = [x for x in arr if x == pivot]
    right = [x for x in arr if x > pivot]
    return quicksort(left) + mid + quicksort(right)`
      }
    ]
  },

  // MONTH 2: WEEKS 5-8
  {
    month: "Month 2",
    category: "Week 5: Trees, Heaps & Tries",
    icon: "boxes",
    topics: [
      {
        id: "binary-trees",
        tier: "Intermediate",
        visualType: "bst",
        title: "Binary Trees & Traversals",
        summary: "In-Order, Pre-Order, Post-Order, and Level-Order (BFS).",
        explanation:
          "Trees model hierarchies with a **root**, **parent/child** links, and **leaves**.\n\n- **In-Order (L, Root, R)** yields sorted order on a BST.\n- **Pre-Order** serializes trees; **Post-Order** deletes/evaluates subtrees bottom-up.",
        analogy:
          "Walking a family tree—Pre-order greets parents before kids; Post-order visits kids before parents.",
        complexity: "All Traversals: O(n) time | O(h) recursion stack",
        codeLang: "Python",
        code: `def inorder(root, out=[]):
    if not root: return out
    inorder(root.left, out)
    out.append(root.val)
    inorder(root.right, out)
    return out`
      },
      {
        id: "trees-bst",
        tier: "Intermediate",
        visualType: "bst",
        title: "BSTs & Self-Balancing (AVL/RB)",
        summary: "Maintaining O(log n) height via tree rotations.",
        explanation:
          "In a **Binary Search Tree**, left < parent < right. If inserted sorted, it skews into a linked list (**O(n)**).\n\n**AVL** and **Red-Black Trees** perform **rotations** to keep height `O(log n)`.",
        analogy:
          "A dictionary where you always keep the spine centered so you never have to flip through 90% of the pages.",
        complexity: "Balanced Search/Insert/Delete: O(log n)",
        codeLang: "Python",
        code: `def search_bst(root, target):
    if not root or root.val == target: return root
    if target < root.val: return search_bst(root.left, target)
    return search_bst(root.right, target)`
      },
      {
        id: "heaps-tries",
        tier: "Advanced",
        visualType: "graph",
        title: "Heaps, Priority Queues & Tries",
        summary: "O(1) min/max peek and prefix-tree autocomplete.",
        explanation:
          "**Min/Max Heaps** store complete binary trees in an array where parents dominate children (**O(log n)** push/pop, **O(1)** peek).\n\n**Tries (Prefix Trees)** store characters per edge for **O(L)** word/autocomplete lookups.",
        analogy:
          "A heap is an ER triage queue; a trie is a phonebook organized letter-by-letter.",
        complexity: "Heap Push/Pop: O(log n) | Trie Lookup: O(word length)",
        codeLang: "Python",
        code: `import heapq
pq = []
heapq.heappush(pq, (1, "Critical Alert"))
heapq.heappush(pq, (3, "Log Cleanup"))
top = heapq.heappop(pq)  # (1, "Critical Alert")`
      }
    ]
  },
  {
    month: "Month 2",
    category: "Week 6: Graphs & Dynamic Programming",
    icon: "cpu",
    topics: [
      {
        id: "graphs-bfs-dfs",
        tier: "Intermediate",
        visualType: "graph",
        title: "Graphs: BFS & DFS",
        summary: "Adjacency lists, shortest unweighted paths, and cycle detection.",
        explanation:
          "**Graphs** model vertices (`V`) and edges (`E`).\n\n- **BFS (Queue)** explores level-by-level—finds shortest path in unweighted graphs.\n- **DFS (Stack/Recursion)** explores deep—great for cycle detection & topological sort.",
        analogy:
          "BFS is ripples spreading on a pond; DFS is exploring one maze corridor to its dead end before backtracking.",
        complexity: "Time: O(V + E) | Space: O(V) visited set",
        codeLang: "Python",
        code: `from collections import deque
def bfs(graph, start):
    q, seen = deque([start]), {start}
    while q:
        node = q.popleft()
        for nei in graph[node]:
            if nei not in seen:
                seen.add(nei); q.append(nei)`
      },
      {
        id: "shortest-paths",
        tier: "Advanced",
        visualType: "graph",
        title: "Dijkstra & A* Shortest Path",
        summary: "Weighted graph routing with priority queues and heuristics.",
        explanation:
          "**Dijkstra's Algorithm** uses a **Min-Heap** to greedily expand the closest unvisited vertex in non-negative weighted graphs.\n\n**A*** adds a heuristic distance-to-goal estimate to focus the search toward the target.",
        analogy:
          "GPS navigation—Dijkstra checks expanding road rings; A* prioritizes roads heading toward your destination.",
        complexity: "Dijkstra: O((V + E) log V) with binary heap",
        codeLang: "Python",
        code: `import heapq
def dijkstra(graph, src):
    dist, pq = {src: 0}, [(0, src)]
    while pq:
        d, u = heapq.heappop(pq)
        if d > dist.get(u, 1e9): continue
        for v, w in graph[u]:
            if d + w < dist.get(v, 1e9):
                dist[v] = d + w
                heapq.heappush(pq, (dist[v], v))
    return dist`
      },
      {
        id: "recursion-dp",
        tier: "Advanced",
        visualType: "dp",
        title: "Dynamic Programming (Memo & Tabulation)",
        summary: "Eliminating exponential recomputation by caching subproblems.",
        explanation:
          "**Dynamic Programming** applies when a problem has **overlapping subproblems** and **optimal substructure**.\n\n- **Memoization**: Top-down recursion + cache.\n- **Tabulation**: Bottom-up iterative DP table.",
        analogy:
          "Writing solved sub-answers in a notebook so you never solve the same sub-puzzle twice.",
        complexity: "Naive Fib: O(2ⁿ) → DP Fib: O(n) time, O(1) space",
        codeLang: "Python",
        code: `def fib_dp(n):
    if n <= 1: return n
    a, b = 0, 1
    for _ in range(2, n + 1):
        a, b = b, a + b
    return b`
      }
    ]
  },
  {
    month: "Month 2",
    category: "Week 7: Computer Architecture & OS",
    icon: "hard-drive",
    topics: [
      {
        id: "cpu-pipeline",
        tier: "Intermediate",
        visualType: "cache",
        title: "CPU Pipeline, Registers & ALU",
        summary: "Fetch-Decode-Execute cycle and instruction pipelining.",
        explanation:
          "The CPU runs an endless **Fetch → Decode → Execute** loop using ultra-fast **Registers** and the **ALU** (Arithmetic Logic Unit).\n\n**Pipelining** overlaps stages of multiple instructions like an assembly line.",
        analogy:
          "A laundry assembly line: while one load is drying, the next is washing, and a third is being sorted.",
        complexity: "Register access: <1 ns (1 clock cycle)",
        codeLang: "Assembly",
        code: `MOV R1, #10   ; Load 10 into register R1
MOV R2, #20   ; Load 20 into register R2
ADD R3, R1, R2 ; R3 = 30 in 1 ALU cycle`
      },
      {
        id: "cpu-cache",
        tier: "Intermediate",
        visualType: "cache",
        title: "L1/L2/L3 Cache & Spatial Locality",
        summary: "Why contiguous arrays beat scattered pointers by 10x.",
        explanation:
          "RAM is ~100x slower than CPU registers. **L1/L2/L3 Caches** bridge the gap.\n\n**Spatial Locality** (sequential array access) lets the CPU prefetch 64-byte cache lines ahead of time.",
        analogy:
          "L1 cache is the pen in your hand (~1 ns), RAM is your desk drawer (~100 ns), SSD is the archive down the hall (~100,000 ns).",
        complexity: "L1: ~1 ns | L2: ~4 ns | RAM: ~100 ns | SSD: ~100,000 ns",
        codeLang: "C",
        code: `// Row-major access hits L1 cache lines sequentially
for (int r = 0; r < N; r++)
  for (int c = 0; c < N; c++)
    sum += matrix[r][c];`
      },
      {
        id: "processes-threads",
        tier: "Advanced",
        visualType: "threads",
        title: "Processes, Threads & Scheduling",
        summary: "Isolated virtual spaces vs shared-heap lightweight threads.",
        explanation:
          "A **Process** owns isolated virtual memory and file descriptors. **Threads** inside a process share the **Heap** while keeping private stacks/registers.\n\nThe OS **Scheduler** preemptively time-slices threads across CPU cores.",
        analogy:
          "Processes are separate houses; threads are multiple chefs working inside the same kitchen.",
        complexity: "Thread Context Switch (~µs) < Process Switch (flushes TLB)",
        codeLang: "Python",
        code: `import threading
def worker(name):
    print(f"Running {name} on shared heap")
t = threading.Thread(target=worker, args=("T1",))
t.start(); t.join()`
      }
    ]
  },
  {
    month: "Month 2",
    category: "Week 8: Concurrency & Memory",
    icon: "hard-drive",
    topics: [
      {
        id: "mutex-deadlocks",
        tier: "Advanced",
        visualType: "threads",
        title: "Mutexes, Semaphores & Deadlocks",
        summary: "Preventing race conditions without freezing your system.",
        explanation:
          "When two threads mutate shared data simultaneously, a **Race Condition** occurs. **Mutexes** enforce mutual exclusion.\n\nA **Deadlock** happens when Thread A holds Lock 1 waiting for Lock 2, while Thread B holds Lock 2 waiting for Lock 1.",
        analogy:
          "Two people in a narrow hallway each refusing to step aside until the other moves first.",
        complexity: "Fix Deadlocks: Always acquire locks in a global canonical order",
        codeLang: "Python",
        code: `import threading
lock = threading.Lock()
counter = 0
with lock:
    counter += 1  # Atomic critical section`
      },
      {
        id: "virtual-memory",
        tier: "Expert",
        visualType: "vmem",
        title: "Virtual Memory, Paging & TLB",
        summary: "How the MMU maps virtual pages to physical RAM frames.",
        explanation:
          "**Virtual Memory** maps fixed-size virtual **Pages** (4 KB) to physical RAM **Frames** via **Page Tables**.\n\nThe **MMU** and **TLB** (Translation Lookaside Buffer) cache address translations in hardware.",
        analogy:
          "Every hotel guest thinks their room is '101', while the front desk (MMU) maps '101' to the real physical room.",
        complexity: "TLB Hit: ~1 cycle | Page Fault (disk swap): millions of cycles",
        codeLang: "Concept",
        code: `Virtual Address (64-bit)
├── Page Number (VPN) ──► TLB / Page Table ──► Physical Frame (PFN)
└── Page Offset       ──► Directly appended  ──► Exact Byte in RAM`
      },
      {
        id: "gc-vs-manual",
        tier: "Advanced",
        visualType: "pointers",
        title: "Garbage Collection vs Manual Memory",
        summary: "Mark-and-Sweep, Reference Counting, and Rust Ownership.",
        explanation:
          "**Manual (C/C++)** requires explicit `malloc`/`free` (risking leaks/use-after-free).\n\n**Garbage Collection (Java/Go/Python)** tracks reachability via **Reference Counting** or **Mark-and-Sweep**. **Rust** enforces zero-cost **Ownership** at compile time.",
        analogy:
          "Manual is washing your own dishes; GC is a busboy cleaning tables periodically; Ownership is a strict check-out receipt.",
        complexity: "Ref Counting: O(1) per pointer | Mark-Sweep: pause proportional to live heap",
        codeLang: "Rust",
        code: `let s1 = String::from("hello");
let s2 = s1; // Ownership moved to s2; s1 cannot be used (no double-free!)`
      }
    ]
  },

  // MONTH 3: WEEKS 9-12
  {
    month: "Month 3",
    category: "Week 9: Computer Networks",
    icon: "network",
    topics: [
      {
        id: "osi-ip",
        tier: "Intermediate",
        visualType: "tcp",
        title: "OSI Model & IP Routing (CIDR)",
        summary: "Layered packets from Physical/Link up to Application.",
        explanation:
          "Networks encapsulate data in layers: **Physical/Link (MAC)** → **Network (IP)** → **Transport (TCP/UDP)** → **Application (HTTP)**.\n\n**IP + Subnet Masks (CIDR)** like `192.168.1.0/24` route packets across autonomous routers.",
        analogy:
          "Putting a letter inside an envelope (HTTP), inside a mailbag (TCP), inside a shipping crate (IP), onto a truck (Ethernet).",
        complexity: "IPv4: 32-bit (~4.3B addresses) | IPv6: 128-bit",
        codeLang: "Network",
        code: `192.168.1.0/24
├── Network Prefix (24 bits): 192.168.1
└── Host Range (8 bits):      .1 to .254 (254 hosts)`
      },
      {
        id: "tcp-udp",
        tier: "Intermediate",
        visualType: "tcp",
        title: "TCP 3-Way Handshake vs UDP",
        summary: "Reliable ordered streams vs low-latency datagrams.",
        explanation:
          "**TCP** uses a **3-way handshake** (`SYN`, `SYN-ACK`, `ACK`) to guarantee ordered, lossless delivery with congestion control.\n\n**UDP** sends fire-and-forget datagrams with minimal overhead—ideal for gaming and live video.",
        analogy:
          "TCP is certified mail with signatures; UDP is shouting across a room—fastest possible, no receipt.",
        complexity: "TCP: Reliable, ordered | UDP: Unreliable, minimal header (8 bytes)",
        codeLang: "Handshake",
        code: `Client                Server
  | --- SYN (seq=x) ---> |
  | <- SYN-ACK (y,x+1) - |
  | --- ACK (y+1) -----> |`
      },
      {
        id: "http-dns",
        tier: "Beginner",
        visualType: "http",
        title: "DNS, HTTP/2 & WebSockets",
        summary: "Domain resolution, multiplexed streams, and full-duplex chat.",
        explanation:
          "**DNS** resolves domains to IPs. **HTTP/1.1–3** powers request/response web APIs.\n\n**WebSockets** upgrade an HTTP connection into a persistent, two-way **full-duplex** pipe for real-time apps.",
        analogy:
          "HTTP is sending letters back and forth; WebSockets is keeping a phone call open.",
        complexity: "DNS cached: <1 ms | WebSocket frame overhead: 2–6 bytes",
        codeLang: "HTTP",
        code: `GET /api/v1/users HTTP/1.1
Host: api.example.com

HTTP/1.1 200 OK`
      }
    ]
  },
  {
    month: "Month 3",
    category: "Week 10: Cryptography & Security",
    icon: "network",
    topics: [
      {
        id: "crypto-hashing",
        tier: "Intermediate",
        visualType: "hashmap",
        title: "Cryptographic Hashing & Salting",
        summary: "One-way digests (SHA-256) and Argon2/bcrypt password safety.",
        explanation:
          "A **cryptographic hash** (SHA-256) is one-way and collision-resistant—a 1-bit input change scrambles the entire output.\n\nPasswords must be **salted** (unique random bytes) and hashed with slow algorithms like **Argon2** or **bcrypt**.",
        analogy:
          "Blending a smoothie—easy to mix fruit into a unique drink, impossible to un-blend back into whole strawberries.",
        complexity: "SHA-256: 256-bit output | Argon2: intentionally memory-hard",
        codeLang: "Python",
        code: `import hashlib, os
salt = os.urandom(16)
digest = hashlib.pbkdf2_hmac("sha256", b"secret", salt, 100_000)`
      },
      {
        id: "tls-encryption",
        tier: "Advanced",
        visualType: "http",
        title: "Symmetric/Asymmetric Crypto & TLS",
        summary: "How HTTPS uses public-key exchange to agree on fast AES keys.",
        explanation:
          "**Asymmetric crypto** (RSA, ECC) uses a Public/Private keypair to safely exchange secrets over untrusted networks.\n\n**TLS** uses asymmetric crypto during the handshake to establish a fast **Symmetric (AES-GCM)** session key.",
        analogy:
          "Mailing an open padlock (public key) so your friend can lock a box only your private key can open.",
        complexity: "TLS 1.3 Handshake: 1-RTT | AES-NI hardware: >10 GB/s",
        codeLang: "Concept",
        code: `1. ClientHello + KeyShare (ECDH)
2. ServerHello + Certificate + KeyShare
3. Both derive identical AES-256 session key!`
      },
      {
        id: "web-security",
        tier: "Advanced",
        visualType: "http",
        title: "Auth (JWT/OAuth2) & OWASP Security",
        summary: "Defending against SQL Injection, XSS, and CSRF.",
        explanation:
          "**SQL Injection** tricks queries via unescaped input—prevented with **Parameterized Queries**.\n\n**XSS** injects malicious JS—prevented by escaping output and **CSP** headers. **JWTs** sign claims cryptographically.",
        analogy:
          "Parameterized SQL puts user input in a sealed envelope so the database never mistakes data for commands.",
        complexity: "Always use parameterized queries + HttpOnly cookies for tokens",
        codeLang: "SQL",
        code: `-- SAFE: Parameterized query treats input strictly as data
SELECT id, name FROM users WHERE email = ?;`
      }
    ]
  },
  {
    month: "Month 3",
    category: "Week 11: Databases & Storage Engines",
    icon: "hard-drive",
    topics: [
      {
        id: "sql-joins",
        tier: "Beginner",
        visualType: "btree",
        title: "Relational Modeling & SQL Joins",
        summary: "Foreign keys, normalization, and INNER vs LEFT JOIN.",
        explanation:
          "Relational databases organize data into **normalized tables** linked by **Primary** and **Foreign Keys** to avoid duplication.\n\n**JOINs** combine related rows across tables using hash joins or index nested loops.",
        analogy:
          "Keeping a separate Contacts sheet and Orders sheet linked by `customer_id` instead of retyping addresses on every order.",
        complexity: "Hash Join: O(N + M) | Index Join: O(N log M)",
        codeLang: "SQL",
        code: `SELECT u.name, o.total
FROM users u
INNER JOIN orders o ON u.id = o.user_id
WHERE o.total > 50;`
      },
      {
        id: "db-indexing",
        tier: "Advanced",
        visualType: "btree",
        title: "B-Trees, LSM-Trees & Indexing",
        summary: "How databases turn full table scans into millisecond lookups.",
        explanation:
          "**B+Trees** (PostgreSQL, MySQL) store sorted keys in disk-friendly pages for **O(log n)** reads.\n\n**LSM-Trees** (RocksDB, Cassandra) buffer writes in memory and flush sorted SSTables for ultra-fast **write throughput**.",
        analogy:
          "A B-Tree is a book's index; an LSM-Tree is jotting notes on a scratchpad and alphabetizing them into a binder later.",
        complexity: "Table Scan: O(n) | B-Tree Lookup: O(log n)",
        codeLang: "SQL",
        code: `CREATE INDEX idx_users_email ON users(email);
SELECT id, name FROM users WHERE email = 'ada@cs.edu';`
      },
      {
        id: "acid-transactions",
        tier: "Expert",
        visualType: "acid",
        title: "ACID & Isolation Levels",
        summary: "Write-Ahead Logs, MVCC, and preventing dirty/phantom reads.",
        explanation:
          "**ACID** guarantees Atomicity, Consistency, Isolation, and Durability via a **Write-Ahead Log (WAL)**.\n\n**MVCC** (Multi-Version Concurrency Control) lets readers see consistent snapshots without blocking writers.",
        analogy:
          "A bank transfer: debiting Account A and crediting Account B must both succeed or both roll back.",
        complexity: "Levels: Read Committed → Repeatable Read → Serializable",
        codeLang: "SQL",
        code: `BEGIN TRANSACTION;
  UPDATE accounts SET balance = balance - 100 WHERE id = 1;
  UPDATE accounts SET balance = balance + 100 WHERE id = 2;
COMMIT;`
      }
    ]
  },
  {
    month: "Month 3",
    category: "Week 12: Distributed Systems",
    icon: "network",
    topics: [
      {
        id: "scaling-caching",
        tier: "Advanced",
        visualType: "graph",
        title: "Load Balancing, Redis Cache & CDNs",
        summary: "Scaling from 1 server to millions of requests per second.",
        explanation:
          "**Load Balancers** distribute traffic across stateless app servers.\n\n**CDNs** cache static assets at edge locations near users, while **Redis/Memcached** serve hot database queries from RAM in **<1 ms**.",
        analogy:
          "Opening 10 checkout lanes (Load Balancer) and keeping bestselling items right at the front counter (Cache).",
        complexity: "Cache Hit: ~0.5 ms | DB Query: ~5–50 ms",
        codeLang: "Python",
        code: `def get_user(uid):
    if cached := redis.get(f"user:{uid}"):
        return cached
    user = db.query("SELECT * FROM users WHERE id=?", uid)
    redis.setex(f"user:{uid}", 300, user)
    return user`
      },
      {
        id: "cap-sharding",
        tier: "Expert",
        visualType: "acid",
        title: "CAP Theorem, Replication & Sharding",
        summary: "Partition tolerance, leader-follower sync, and consistent hashing.",
        explanation:
          "The **CAP Theorem** states that during a network **Partition (P)**, a distributed store must choose **Consistency (CP)** or **Availability (AP)**.\n\n**Sharding** splits data across machines using **Consistent Hashing**.",
        analogy:
          "Two disconnected bank branches deciding whether to freeze withdrawals (CP) or risk overdrafts (AP).",
        complexity: "Consistent Hashing: only K/N keys move when adding a shard",
        codeLang: "Concept",
        code: `Shard = hash(user_id) % num_shards  (or Consistent Hash Ring)`
      },
      {
        id: "consensus-queues",
        tier: "Expert",
        visualType: "acid",
        title: "Consensus (Raft) & Message Queues",
        summary: "Leader election, quorum commits, and async event pipelines.",
        explanation:
          "**Raft/Paxos** achieve fault-tolerant consensus across clusters by requiring a **Majority Quorum** (`N/2 + 1`) to elect a leader and commit logs.\n\n**Message Queues (Kafka)** decouple producers and consumers asynchronously.",
        analogy:
          "A jury voting—as long as a majority agrees on the verdict, one absent member doesn't stall the decision.",
        complexity: "Quorum fault tolerance: tolerates F failures with 2F + 1 nodes",
        codeLang: "Concept",
        code: `Cluster of 5 nodes → Quorum = 3 → Survives 2 node crashes!`
      }
    ]
  }
];

const QUIZZES = [
  {
    topicId: "binary-logic",
    question: "What decimal value does the 8-bit binary number 00001101 represent?",
    options: ["11", "13", "15", "21"],
    correct: 1,
    explanation: "8 + 4 + 1 = 13 (bits at positions 2³, 2², and 2⁰ are set)."
  },
  {
    topicId: "ram-pointers",
    question: "Which memory region is automatically freed when a function returns?",
    options: ["Heap", "Stack", "Hard Disk", "TLB"],
    correct: 1,
    explanation: "Stack frames are popped automatically on function return, whereas Heap allocations live until freed or garbage-collected."
  },
  {
    topicId: "arrays-hashmaps",
    question: "What is the average-case time complexity of looking up a key in a Hash Map?",
    options: ["O(1)", "O(log n)", "O(n)", "O(n log n)"],
    correct: 0,
    explanation: "A good hash function maps keys directly to bucket indices in constant O(1) time on average."
  },
  {
    topicId: "stacks-queues",
    question: "Which ordering rule does a Queue follow?",
    options: ["LIFO (Last-In, First-Out)", "FIFO (First-In, First-Out)", "Random Access", "Priority Only"],
    correct: 1,
    explanation: "Queues process items in First-In, First-Out order, like a line at a store."
  },
  {
    topicId: "binary-search",
    question: "In an array of 1,024 sorted elements, how many comparisons does Binary Search need at most?",
    options: ["512", "100", "11", "1024"],
    correct: 2,
    explanation: "Since log₂(1024) = 10, halving the array takes at most 10–11 comparisons."
  },
  {
    topicId: "merge-sort",
    question: "Which sorting algorithm has O(n log n) guaranteed worst-case time complexity and is stable?",
    options: ["Quick Sort", "Bubble Sort", "Merge Sort", "Selection Sort"],
    correct: 2,
    explanation: "Merge Sort always splits and merges in O(n log n) time and preserves equal-element order."
  },
  {
    topicId: "graphs-bfs-dfs",
    question: "Which data structure is used to implement Breadth-First Search (BFS)?",
    options: ["Stack", "Queue", "Binary Search Tree", "Hash Set only"],
    correct: 1,
    explanation: "BFS explores neighbors level-by-level using a FIFO Queue, whereas DFS uses a Stack."
  },
  {
    topicId: "mutex-deadlocks",
    question: "What is the simplest way to prevent a circular-wait Deadlock between two locks?",
    options: ["Use faster CPUs", "Acquire locks in a consistent global order", "Disable virtual memory", "Use UDP instead of TCP"],
    correct: 1,
    explanation: "If every thread acquires Lock A before Lock B, a circular wait cycle cannot form."
  },
  {
    topicId: "virtual-memory",
    question: "Which hardware component caches recent Virtual-to-Physical page translations?",
    options: ["ALU", "TLB (Translation Lookaside Buffer)", "DMA Controller", "BIOS"],
    correct: 1,
    explanation: "The TLB is a fast cache inside the MMU that avoids walking page tables on every memory access."
  },
  {
    topicId: "tcp-udp",
    question: "Which protocol is best suited for real-time multiplayer gaming where low latency beats retransmission?",
    options: ["TCP", "HTTP/1.1", "UDP", "SMTP"],
    correct: 2,
    explanation: "UDP skips handshakes and retransmissions, avoiding head-of-line blocking."
  },
  {
    topicId: "web-security",
    question: "What is the primary defense against SQL Injection?",
    options: ["Base64 encoding", "Parameterized queries (prepared statements)", "Using HTTPS", "Minifying JavaScript"],
    correct: 1,
    explanation: "Parameterized queries separate SQL code from user-supplied data so input can never alter query syntax."
  },
  {
    topicId: "db-indexing",
    question: "What is the main trade-off of adding many B-Tree indexes to a SQL table?",
    options: ["SELECT queries get slower", "INSERT/UPDATE/DELETE operations get slower", "Rows can no longer have NULLs", "Database loses ACID durability"],
    correct: 1,
    explanation: "Every write must also update each B-Tree index, trading write speed and disk space for faster reads."
  },
  {
    topicId: "cap-sharding",
    question: "According to the CAP theorem, during a network partition, what must a distributed store choose between?",
    options: ["Atomicity or Durability", "Consistency or Availability", "Latency or Bandwidth", "SQL or NoSQL"],
    correct: 1,
    explanation: "During a partition (P), nodes cannot all sync, so the system must choose Consistency (CP) or Availability (AP)."
  },
  {
    topicId: "consensus-queues",
    question: "In a 5-node Raft cluster, what is the minimum quorum needed to elect a leader and commit writes?",
    options: ["2 nodes", "3 nodes", "4 nodes", "5 nodes"],
    correct: 1,
    explanation: "Majority quorum is floor(N/2) + 1 = 3 nodes, allowing the cluster to survive up to 2 node failures."
  }
];

const QUICK_PROMPTS = [
  "Binary & Logic Gates",
  "Hash Maps",
  "Virtual Memory",
  "CAP Theorem",
  "Quiz me",
  "Open CS Arena"
];

const MODE_HINTS = {
  tutor: "Visual diagrams, analogies & complexity",
  socratic: "Guided hints & questions before revealing answers",
  code: "Concise implementations & complexity specs",
  quiz: "Interactive multiple-choice knowledge checks"
};

const TOPIC_ALIASES = [
  { id: "binary-logic", keys: ["binary", "bit", "byte", "logic gate", "xor", "bitwise"] },
  { id: "ram-pointers", keys: ["pointer", "ram", "address", "stack vs heap", "variable"] },
  { id: "big-o", keys: ["big o", "big-o", "complexity", "asymptotic", "o(n)", "o(1)", "o(log"] },
  { id: "dynamic-arrays", keys: ["dynamic array", "resizing", "amortized", "array"] },
  { id: "arrays-hashmaps", keys: ["hash", "hashmap", "dictionary", "collision", "two sum"] },
  { id: "stacks-queues", keys: ["stack", "queue", "deque", "lifo", "fifo"] },
  { id: "linked-lists", keys: ["linked list", "singly", "doubly", "lru"] },
  { id: "binary-search", keys: ["binary search", "two pointer", "midpoint"] },
  { id: "recursion-basics", keys: ["recursion", "call stack", "base case", "factorial"] },
  { id: "elementary-sorts", keys: ["bubble", "selection", "insertion"] },
  { id: "merge-sort", keys: ["merge sort", "mergesort", "divide"] },
  { id: "quick-sort", keys: ["quick sort", "quicksort", "pivot", "sort"] },
  { id: "binary-trees", keys: ["traversal", "inorder", "preorder", "postorder"] },
  { id: "trees-bst", keys: ["tree", "bst", "avl", "red-black"] },
  { id: "heaps-tries", keys: ["heap", "priority queue", "trie", "prefix"] },
  { id: "graphs-bfs-dfs", keys: ["graph", "bfs", "dfs", "adjacency"] },
  { id: "shortest-paths", keys: ["dijkstra", "a*", "shortest path"] },
  { id: "recursion-dp", keys: ["dynamic programming", "dp", "memoization", "tabulation", "fibonacci"] },
  { id: "cpu-pipeline", keys: ["pipeline", "alu", "register", "assembly"] },
  { id: "cpu-cache", keys: ["cache", "l1", "l2", "locality"] },
  { id: "processes-threads", keys: ["process", "thread", "scheduling", "context switch"] },
  { id: "mutex-deadlocks", keys: ["mutex", "semaphore", "deadlock", "race condition", "lock"] },
  { id: "virtual-memory", keys: ["virtual memory", "paging", "page table", "mmu", "tlb"] },
  { id: "gc-vs-manual", keys: ["garbage collection", "ownership", "rust", "malloc"] },
  { id: "osi-ip", keys: ["osi", "cidr", "subnet", "ip routing"] },
  { id: "tcp-udp", keys: ["tcp", "udp", "handshake", "syn"] },
  { id: "http-dns", keys: ["http", "dns", "websocket"] },
  { id: "crypto-hashing", keys: ["sha", "salt", "bcrypt", "argon2"] },
  { id: "tls-encryption", keys: ["tls", "https", "rsa", "aes", "encryption"] },
  { id: "web-security", keys: ["sql injection", "xss", "csrf", "jwt", "oauth", "owasp"] },
  { id: "sql-joins", keys: ["join", "relational", "foreign key", "sql"] },
  { id: "db-indexing", keys: ["index", "b-tree", "btree", "lsm"] },
  { id: "acid-transactions", keys: ["acid", "transaction", "mvcc", "wal"] },
  { id: "scaling-caching", keys: ["load balancer", "redis", "cdn", "scaling"] },
  { id: "cap-sharding", keys: ["cap", "sharding", "replication", "consistent hashing"] },
  { id: "consensus-queues", keys: ["raft", "paxos", "consensus", "kafka", "quorum"] }
];

function findTopicById(id) {
  for (const g of CURRICULUM) {
    const found = g.topics.find((t) => t.id === id);
    if (found) return found;
  }
  return null;
}

function getNextTopic(currentId) {
  const flat = CURRICULUM.flatMap((g) => g.topics);
  const idx = flat.findIndex((t) => t.id === currentId);
  if (idx === -1 || idx + 1 >= flat.length) return flat[0];
  return flat[idx + 1];
}

function matchTopic(query) {
  const q = query.toLowerCase();
  for (const entry of TOPIC_ALIASES) {
    if (entry.keys.some((k) => q.includes(k))) {
      return findTopicById(entry.id);
    }
  }
  return null;
}

function CategoryIcon({ name }) {
  if (name === "boxes") return <Boxes className="w-3.5 h-3.5 text-indigo-400" />;
  if (name === "cpu") return <Cpu className="w-3.5 h-3.5 text-indigo-400" />;
  if (name === "hard-drive") return <HardDrive className="w-3.5 h-3.5 text-indigo-400" />;
  return <Network className="w-3.5 h-3.5 text-indigo-400" />;
}

function TopicVisual({ type, title, complexity }) {
  const [viewMode, setViewMode] = useState("diagram");
  if (!type) return null;

  const miniChartData = [
    { n: "10", fast: 1, logn: 3, linear: 10, quad: 100 },
    { n: "25", fast: 1, logn: 5, linear: 25, quad: 625 },
    { n: "50", fast: 1, logn: 6, linear: 50, quad: 2500 },
    { n: "100", fast: 1, logn: 7, linear: 100, quad: 10000 }
  ];

  return (
    <div className="rounded-xl border border-white/10 bg-[#06070c] p-3.5 overflow-x-auto space-y-2.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-wider text-sky-400">
          <Eye className="w-3 h-3" />
          <span>Visual Aid</span>
        </div>
        <div className="flex items-center gap-1 bg-white/[0.04] p-0.5 rounded-lg border border-white/10">
          <button
            type="button"
            onClick={() => setViewMode("diagram")}
            className={`px-2 py-0.5 rounded-md text-[10px] font-semibold transition flex items-center gap-1 ${
              viewMode === "diagram" ? "bg-indigo-600 text-white" : "text-slate-400 hover:text-white"
            }`}
          >
            <Eye className="w-2.5 h-2.5" />
            Diagram
          </button>
          <button
            type="button"
            onClick={() => setViewMode("map")}
            className={`px-2 py-0.5 rounded-md text-[10px] font-semibold transition flex items-center gap-1 ${
              viewMode === "map" ? "bg-indigo-600 text-white" : "text-slate-400 hover:text-white"
            }`}
          >
            <GitFork className="w-2.5 h-2.5" />
            Concept Map
          </button>
          <button
            type="button"
            onClick={() => setViewMode("chart")}
            className={`px-2 py-0.5 rounded-md text-[10px] font-semibold transition flex items-center gap-1 ${
              viewMode === "chart" ? "bg-indigo-600 text-white" : "text-slate-400 hover:text-white"
            }`}
          >
            <BarChart3 className="w-2.5 h-2.5" />
            Chart
          </button>
        </div>
      </div>

      {viewMode === "map" ? (
        <svg viewBox="0 0 460 120" className="w-full h-32 min-w-[340px]">
          <line x1="230" y1="60" x2="88" y2="28" stroke="#6366f1" strokeWidth="1.5" strokeDasharray="4 3" />
          <line x1="230" y1="60" x2="372" y2="28" stroke="#38bdf8" strokeWidth="1.5" strokeDasharray="4 3" />
          <line x1="230" y1="60" x2="88" y2="94" stroke="#34d399" strokeWidth="1.5" strokeDasharray="4 3" />
          <line x1="230" y1="60" x2="372" y2="94" stroke="#fbbf24" strokeWidth="1.5" strokeDasharray="4 3" />
          <rect x="150" y="42" width="160" height="36" rx="10" fill="#1e1b4b" stroke="#818cf8" strokeWidth="2" />
          <text x="230" y="64" textAnchor="middle" fill="#fff" fontSize="10" fontWeight="bold" fontFamily="sans-serif">
            {(title || "CS Concept").slice(0, 24)}
          </text>
          <rect x="14" y="12" width="128" height="28" rx="8" fill="#0f172a" stroke="#6366f1" />
          <text x="78" y="30" textAnchor="middle" fill="#c7d2fe" fontSize="9" fontFamily="monospace">Core Mechanism</text>
          <rect x="318" y="12" width="128" height="28" rx="8" fill="#0f172a" stroke="#38bdf8" />
          <text x="382" y="30" textAnchor="middle" fill="#bae6fd" fontSize="9" fontFamily="monospace">Visual Structure</text>
          <rect x="14" y="80" width="128" height="28" rx="8" fill="#064e3b" stroke="#34d399" />
          <text x="78" y="98" textAnchor="middle" fill="#6ee7b7" fontSize="9" fontFamily="monospace">
            {(complexity || "O(1) / O(log n)").slice(0, 20)}
          </text>
          <rect x="318" y="80" width="128" height="28" rx="8" fill="#451a03" stroke="#fbbf24" />
          <text x="382" y="98" textAnchor="middle" fill="#fde68a" fontSize="9" fontFamily="monospace">Real-World Analogy</text>
        </svg>
      ) : viewMode === "chart" ? (
        <div className="relative h-40 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={miniChartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.15)" />
              <XAxis dataKey="n" stroke="#64748b" tick={{ fill: "#94a3b8", fontSize: 10 }} />
              <YAxis stroke="#64748b" tick={{ fill: "#94a3b8", fontSize: 10 }} />
              <Tooltip contentStyle={{ backgroundColor: "#0f172a", borderColor: "#334155", borderRadius: "8px", fontSize: "11px" }} />
              <Legend wrapperStyle={{ fontSize: "10px" }} />
              <Line type="monotone" dataKey="fast" name="O(1)" stroke="#34d399" strokeWidth={2} dot={false} />
              <Line type="monotone" dataKey="logn" name="O(log n)" stroke="#38bdf8" strokeWidth={2} dot={false} />
              <Line type="monotone" dataKey="linear" name="O(n)" stroke="#818cf8" strokeWidth={2} dot={false} />
              <Line type="monotone" dataKey="quad" name="O(n²)" stroke="#fb7185" strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      ) : (
        <>

      {type === "binary" && (
        <svg viewBox="0 0 460 88" className="w-full h-24 min-w-[340px]">
          {[128, 64, 32, 16, 8, 4, 2, 1].map((w, i) => {
            const bit = [0, 0, 0, 0, 1, 1, 0, 1][i];
            const x = 14 + i * 54;
            return (
              <g key={w}>
                <text x={x + 22} y="16" textAnchor="middle" fill="#94a3b8" fontSize="10" fontFamily="monospace">{w}</text>
                <rect x={x} y="24" width="44" height="36" rx="6" fill={bit ? "#0e7490" : "#0f172a"} stroke={bit ? "#22d3ee" : "#334155"} strokeWidth="2" />
                <text x={x + 22} y="47" textAnchor="middle" fill={bit ? "#ecfeff" : "#64748b"} fontSize="15" fontWeight="bold" fontFamily="monospace">{bit}</text>
              </g>
            );
          })}
          <text x="230" y="78" textAnchor="middle" fill="#34d399" fontSize="11" fontFamily="monospace">8 + 4 + 1 = 13 (Decimal) • 0x0D (Hex)</text>
        </svg>
      )}

      {type === "pointers" && (
        <svg viewBox="0 0 460 88" className="w-full h-24 min-w-[340px]">
          <rect x="24" y="20" width="136" height="48" rx="8" fill="#1e1b4b" stroke="#818cf8" strokeWidth="2" />
          <text x="92" y="39" textAnchor="middle" fill="#a5b4fc" fontSize="10" fontFamily="monospace">ptr (0x0FC)</text>
          <text x="92" y="57" textAnchor="middle" fill="#fff" fontSize="12" fontWeight="bold" fontFamily="monospace">0x100</text>
          <line x1="160" y1="44" x2="262" y2="44" stroke="#22d3ee" strokeWidth="2.5" />
          <polygon points="262,44 254,39 254,49" fill="#22d3ee" />
          <text x="211" y="36" textAnchor="middle" fill="#67e8f9" fontSize="10" fontFamily="monospace">*ptr</text>
          <rect x="266" y="20" width="166" height="48" rx="8" fill="#064e3b" stroke="#34d399" strokeWidth="2" />
          <text x="349" y="39" textAnchor="middle" fill="#6ee7b7" fontSize="10" fontFamily="monospace">int x @ 0x100</text>
          <text x="349" y="57" textAnchor="middle" fill="#fff" fontSize="14" fontWeight="bold" fontFamily="monospace">42 → 99</text>
        </svg>
      )}

      {type === "stackqueue" && (
        <svg viewBox="0 0 460 96" className="w-full h-24 min-w-[340px]">
          <text x="95" y="14" textAnchor="middle" fill="#818cf8" fontSize="10" fontFamily="monospace">STACK (LIFO)</text>
          <rect x="45" y="22" width="100" height="20" rx="4" fill="#1e1b4b" stroke="#818cf8" />
          <text x="95" y="36" textAnchor="middle" fill="#fff" fontSize="10" fontFamily="monospace">C (Top / Pop)</text>
          <rect x="45" y="45" width="100" height="20" rx="4" fill="#0f172a" stroke="#475569" />
          <text x="95" y="59" textAnchor="middle" fill="#cbd5e1" fontSize="10" fontFamily="monospace">B</text>
          <rect x="45" y="68" width="100" height="20" rx="4" fill="#0f172a" stroke="#475569" />
          <text x="95" y="82" textAnchor="middle" fill="#cbd5e1" fontSize="10" fontFamily="monospace">A</text>

          <text x="320" y="14" textAnchor="middle" fill="#22d3ee" fontSize="10" fontFamily="monospace">QUEUE (FIFO)</text>
          {["A (Out)", "B", "C (In)"].map((label, i) => (
            <g key={label}>
              <rect x={200 + i * 82} y="36" width="76" height="32" rx="6" fill={i === 0 ? "#064e3b" : "#083344"} stroke={i === 0 ? "#34d399" : "#22d3ee"} />
              <text x={238 + i * 82} y="56" textAnchor="middle" fill="#fff" fontSize="10" fontFamily="monospace">{label}</text>
            </g>
          ))}
        </svg>
      )}

      {type === "hashmap" && (
        <svg viewBox="0 0 460 96" className="w-full h-24 min-w-[340px]">
          <rect x="10" y="28" width="84" height="36" rx="6" fill="#1e1b4b" stroke="#818cf8" strokeWidth="2" />
          <text x="52" y="50" textAnchor="middle" fill="#e0e7ff" fontSize="12" fontFamily="monospace">"ada"</text>
          <line x1="94" y1="46" x2="136" y2="46" stroke="#22d3ee" strokeWidth="2" />
          <rect x="138" y="24" width="106" height="44" rx="8" fill="#083344" stroke="#22d3ee" strokeWidth="2" />
          <text x="191" y="43" textAnchor="middle" fill="#67e8f9" fontSize="10" fontFamily="monospace">hash("ada")</text>
          <text x="191" y="58" textAnchor="middle" fill="#a5f3fc" fontSize="10" fontFamily="monospace">% 4 = 2</text>
          <line x1="244" y1="46" x2="292" y2="56" stroke="#34d399" strokeWidth="2" />
          {[0, 1, 2, 3].map((b) => (
            <g key={b}>
              <rect x="296" y={8 + b * 21} width="150" height="18" rx="4" fill={b === 2 ? "#064e3b" : "#0f172a"} stroke={b === 2 ? "#34d399" : "#334155"} />
              <text x="308" y={20 + b * 21} fill="#94a3b8" fontSize="10" fontFamily="monospace">[{b}]</text>
              <text x="336" y={20 + b * 21} fill={b === 2 ? "#6ee7b7" : "#475569"} fontSize="10" fontFamily="monospace">
                {b === 2 ? '→ "ada": 42 (O(1))' : "empty"}
              </text>
            </g>
          ))}
        </svg>
      )}

      {type === "linkedlist" && (
        <svg viewBox="0 0 460 76" className="w-full h-20 min-w-[340px]">
          {[12, 45, 78].map((val, i) => {
            const x = 14 + i * 130;
            return (
              <g key={val}>
                <rect x={x} y="18" width="52" height="36" rx="5" fill="#1e1b4b" stroke="#818cf8" strokeWidth="2" />
                <text x={x + 26} y="41" textAnchor="middle" fill="#fff" fontSize="13" fontFamily="monospace">{val}</text>
                <rect x={x + 52} y="18" width="38" height="36" rx="5" fill="#0f172a" stroke="#22d3ee" strokeWidth="2" />
                <text x={x + 71} y="40" textAnchor="middle" fill="#67e8f9" fontSize="10" fontFamily="monospace">next</text>
                <line x1={x + 90} y1="36" x2={x + 128} y2="36" stroke="#22d3ee" strokeWidth="2" />
                <polygon points={`${x + 128},36 ${x + 121},32 ${x + 121},40`} fill="#22d3ee" />
              </g>
            );
          })}
          <rect x="404" y="22" width="44" height="28" rx="5" fill="#1e293b" stroke="#64748b" />
          <text x="426" y="40" textAnchor="middle" fill="#94a3b8" fontSize="11" fontFamily="monospace">NULL</text>
        </svg>
      )}

      {type === "bst" && (
        <svg viewBox="0 0 460 110" className="w-full h-28 min-w-[320px]">
          <line x1="230" y1="24" x2="140" y2="62" stroke="#334155" strokeWidth="2" />
          <line x1="230" y1="24" x2="320" y2="62" stroke="#334155" strokeWidth="2" />
          <line x1="140" y1="62" x2="95" y2="92" stroke="#334155" strokeWidth="2" />
          <line x1="140" y1="62" x2="185" y2="92" stroke="#334155" strokeWidth="2" />
          {[
            { x: 230, y: 24, v: 50, c: "#6366f1" },
            { x: 140, y: 62, v: 30, c: "#22d3ee" },
            { x: 320, y: 62, v: 70, c: "#34d399" },
            { x: 95, y: 92, v: 20, c: "#22d3ee" },
            { x: 185, y: 92, v: 40, c: "#22d3ee" }
          ].map((n) => (
            <g key={n.v}>
              <circle cx={n.x} cy={n.y} r="15" fill="#0f172a" stroke={n.c} strokeWidth="2.5" />
              <text x={n.x} y={n.y + 4} textAnchor="middle" fill="#f8fafc" fontSize="11" fontFamily="monospace">{n.v}</text>
            </g>
          ))}
          <text x="58" y="34" fill="#22d3ee" fontSize="10" fontFamily="monospace">&lt; 50 Left</text>
          <text x="355" y="34" fill="#34d399" fontSize="10" fontFamily="monospace">&gt; 50 Right</text>
        </svg>
      )}

      {type === "graph" && (
        <svg viewBox="0 0 460 100" className="w-full h-24 min-w-[320px]">
          <line x1="80" y1="50" x2="190" y2="25" stroke="#475569" strokeWidth="2" />
          <line x1="80" y1="50" x2="190" y2="75" stroke="#475569" strokeWidth="2" />
          <line x1="190" y1="25" x2="310" y2="50" stroke="#22d3ee" strokeWidth="2.5" />
          <line x1="190" y1="75" x2="310" y2="50" stroke="#475569" strokeWidth="2" />
          {[
            { x: 80, y: 50, l: "A", c: "#34d399" },
            { x: 190, y: 25, l: "B", c: "#22d3ee" },
            { x: 190, y: 75, l: "C", c: "#818cf8" },
            { x: 310, y: 50, l: "D", c: "#fbbf24" }
          ].map((n) => (
            <g key={n.l}>
              <circle cx={n.x} cy={n.y} r="16" fill="#0f172a" stroke={n.c} strokeWidth="2.5" />
              <text x={n.x} y={n.y + 4} textAnchor="middle" fill="#fff" fontSize="12" fontFamily="monospace">{n.l}</text>
            </g>
          ))}
          <text x="395" y="46" textAnchor="middle" fill="#94a3b8" fontSize="10" fontFamily="monospace">BFS: A → B,C → D</text>
          <text x="395" y="62" textAnchor="middle" fill="#67e8f9" fontSize="10" fontFamily="monospace">O(V + E)</text>
        </svg>
      )}

      {type === "bigo" && (
        <svg viewBox="0 0 460 95" className="w-full h-24 min-w-[320px]">
          <line x1="40" y1="80" x2="430" y2="80" stroke="#334155" strokeWidth="2" />
          <line x1="40" y1="10" x2="40" y2="80" stroke="#334155" strokeWidth="2" />
          <path d="M40 74 L420 74" stroke="#34d399" strokeWidth="2" fill="none" />
          <path d="M40 74 Q160 56 420 50" stroke="#22d3ee" strokeWidth="2" fill="none" />
          <path d="M40 74 L420 26" stroke="#818cf8" strokeWidth="2" fill="none" />
          <path d="M40 74 Q220 65 300 10" stroke="#fb7185" strokeWidth="2" fill="none" />
          <text x="310" y="18" fill="#fb7185" fontSize="10" fontFamily="monospace">O(n²)</text>
          <text x="424" y="28" fill="#818cf8" fontSize="10" fontFamily="monospace">O(n)</text>
          <text x="424" y="52" fill="#22d3ee" fontSize="10" fontFamily="monospace">O(log n)</text>
          <text x="424" y="76" fill="#34d399" fontSize="10" fontFamily="monospace">O(1)</text>
        </svg>
      )}

      {type === "bsearch" && (
        <svg viewBox="0 0 460 88" className="w-full h-24 min-w-[340px]">
          {[2, 5, 9, 14, 21, 33, 48].map((v, i) => {
            const x = 22 + i * 60;
            const isMid = i === 3;
            return (
              <g key={v}>
                <rect x={x} y="24" width="52" height="32" rx="6" fill={isMid ? "#083344" : "#0f172a"} stroke={isMid ? "#22d3ee" : "#334155"} strokeWidth="2" />
                <text x={x + 26} y="44" textAnchor="middle" fill="#fff" fontSize="12" fontFamily="monospace">{v}</text>
              </g>
            );
          })}
          <text x="48" y="72" textAnchor="middle" fill="#818cf8" fontSize="10" fontFamily="monospace">lo</text>
          <text x="228" y="72" textAnchor="middle" fill="#22d3ee" fontSize="10" fontFamily="monospace">mid (halve!)</text>
          <text x="408" y="72" textAnchor="middle" fill="#34d399" fontSize="10" fontFamily="monospace">hi</text>
        </svg>
      )}

      {type === "sorting" && (
        <svg viewBox="0 0 460 88" className="w-full h-24 min-w-[320px]">
          <rect x="165" y="6" width="130" height="22" rx="5" fill="#1e1b4b" stroke="#818cf8" />
          <text x="230" y="21" textAnchor="middle" fill="#e0e7ff" fontSize="11" fontFamily="monospace">[38, 27, 43, 10]</text>
          <line x1="205" y1="28" x2="135" y2="46" stroke="#475569" strokeWidth="1.5" />
          <line x1="255" y1="28" x2="325" y2="46" stroke="#475569" strokeWidth="1.5" />
          <rect x="85" y="46" width="100" height="20" rx="5" fill="#083344" stroke="#22d3ee" />
          <text x="135" y="60" textAnchor="middle" fill="#67e8f9" fontSize="10" fontFamily="monospace">[27, 38]</text>
          <rect x="275" y="46" width="100" height="20" rx="5" fill="#083344" stroke="#22d3ee" />
          <text x="325" y="60" textAnchor="middle" fill="#67e8f9" fontSize="10" fontFamily="monospace">[10, 43]</text>
          <text x="230" y="83" textAnchor="middle" fill="#34d399" fontSize="10" fontFamily="monospace">Merge → [10, 27, 38, 43] • O(n log n)</text>
        </svg>
      )}

      {type === "dp" && (
        <svg viewBox="0 0 460 95" className="w-full h-24 min-w-[320px]">
          <line x1="230" y1="22" x2="140" y2="54" stroke="#475569" strokeWidth="2" />
          <line x1="230" y1="22" x2="320" y2="54" stroke="#475569" strokeWidth="2" />
          <circle cx="230" cy="20" r="15" fill="#1e1b4b" stroke="#818cf8" strokeWidth="2" />
          <text x="230" y="24" textAnchor="middle" fill="#fff" fontSize="10" fontFamily="monospace">f(4)</text>
          <circle cx="140" cy="56" r="15" fill="#083344" stroke="#22d3ee" strokeWidth="2" />
          <text x="140" y="60" textAnchor="middle" fill="#fff" fontSize="10" fontFamily="monospace">f(3)</text>
          <circle cx="320" cy="56" r="15" fill="#064e3b" stroke="#34d399" strokeWidth="2" strokeDasharray="3 2" />
          <text x="320" y="60" textAnchor="middle" fill="#6ee7b7" fontSize="10" fontFamily="monospace">f(2)</text>
          <text x="320" y="84" textAnchor="middle" fill="#34d399" fontSize="10" fontFamily="monospace">Cached in memo[]! O(1)</text>
        </svg>
      )}

      {type === "cache" && (
        <svg viewBox="0 0 460 92" className="w-full h-24 min-w-[340px]">
          {[
            { x: 14, w: 92, label: "L1 Cache", sub: "~1 ns", c: "#34d399" },
            { x: 122, w: 98, label: "L2/L3", sub: "~4-15 ns", c: "#22d3ee" },
            { x: 236, w: 98, label: "RAM", sub: "~100 ns", c: "#818cf8" },
            { x: 350, w: 98, label: "NVMe SSD", sub: "~100,000 ns", c: "#fb7185" }
          ].map((b) => (
            <g key={b.label}>
              <rect x={b.x} y="18" width={b.w} height="52" rx="8" fill="#0f172a" stroke={b.c} strokeWidth="2" />
              <text x={b.x + b.w / 2} y="41" textAnchor="middle" fill="#fff" fontSize="11" fontWeight="bold" fontFamily="monospace">{b.label}</text>
              <text x={b.x + b.w / 2} y="58" textAnchor="middle" fill={b.c} fontSize="10" fontFamily="monospace">{b.sub}</text>
            </g>
          ))}
        </svg>
      )}

      {type === "threads" && (
        <svg viewBox="0 0 460 92" className="w-full h-24 min-w-[340px]">
          <rect x="20" y="10" width="420" height="72" rx="10" fill="#0f172a" stroke="#6366f1" strokeWidth="2" />
          <text x="36" y="26" fill="#a5b4fc" fontSize="10" fontFamily="monospace">PROCESS (Isolated Virtual Memory)</text>
          <rect x="36" y="34" width="110" height="36" rx="6" fill="#083344" stroke="#22d3ee" />
          <text x="91" y="56" textAnchor="middle" fill="#67e8f9" fontSize="11" fontFamily="monospace">Thread 1</text>
          <rect x="166" y="34" width="110" height="36" rx="6" fill="#083344" stroke="#22d3ee" />
          <text x="221" y="56" textAnchor="middle" fill="#67e8f9" fontSize="11" fontFamily="monospace">Thread 2</text>
          <rect x="296" y="34" width="126" height="36" rx="6" fill="#064e3b" stroke="#34d399" />
          <text x="359" y="56" textAnchor="middle" fill="#6ee7b7" fontSize="10" fontFamily="monospace">Shared Heap + Lock</text>
        </svg>
      )}

      {type === "vmem" && (
        <svg viewBox="0 0 460 88" className="w-full h-24 min-w-[340px]">
          <rect x="12" y="24" width="112" height="38" rx="6" fill="#1e1b4b" stroke="#818cf8" strokeWidth="2" />
          <text x="68" y="47" textAnchor="middle" fill="#fff" fontSize="11" fontFamily="monospace">Virtual Addr</text>
          <line x1="124" y1="43" x2="162" y2="43" stroke="#22d3ee" strokeWidth="2" />
          <rect x="164" y="20" width="128" height="46" rx="8" fill="#083344" stroke="#22d3ee" strokeWidth="2" />
          <text x="228" y="41" textAnchor="middle" fill="#67e8f9" fontSize="11" fontFamily="monospace">MMU + TLB</text>
          <text x="228" y="56" textAnchor="middle" fill="#a5f3fc" fontSize="9" fontFamily="monospace">Page Table Lookup</text>
          <line x1="292" y1="43" x2="330" y2="43" stroke="#34d399" strokeWidth="2" />
          <rect x="332" y="24" width="116" height="38" rx="6" fill="#064e3b" stroke="#34d399" strokeWidth="2" />
          <text x="390" y="47" textAnchor="middle" fill="#6ee7b7" fontSize="11" fontFamily="monospace">Physical RAM</text>
        </svg>
      )}

      {(type === "tcp" || type === "http") && (
        <svg viewBox="0 0 460 92" className="w-full h-24 min-w-[340px]">
          <rect x="20" y="14" width="90" height="64" rx="8" fill="#1e1b4b" stroke="#818cf8" strokeWidth="2" />
          <text x="65" y="50" textAnchor="middle" fill="#fff" fontSize="12" fontFamily="monospace">Client</text>
          <rect x="350" y="14" width="90" height="64" rx="8" fill="#064e3b" stroke="#34d399" strokeWidth="2" />
          <text x="395" y="50" textAnchor="middle" fill="#fff" fontSize="12" fontFamily="monospace">Server</text>
          <line x1="115" y1="26" x2="345" y2="26" stroke="#22d3ee" strokeWidth="2" />
          <text x="230" y="21" textAnchor="middle" fill="#67e8f9" fontSize="10" fontFamily="monospace">
            {type === "tcp" ? "1. SYN →" : "1. DNS + TLS →"}
          </text>
          <line x1="345" y1="48" x2="115" y2="48" stroke="#fbbf24" strokeWidth="2" />
          <text x="230" y="43" textAnchor="middle" fill="#fde68a" fontSize="10" fontFamily="monospace">
            {type === "tcp" ? "← 2. SYN-ACK" : "← 2. 200 OK"}
          </text>
          <line x1="115" y1="70" x2="345" y2="70" stroke="#34d399" strokeWidth="2" />
          <text x="230" y="65" textAnchor="middle" fill="#6ee7b7" fontSize="10" fontFamily="monospace">
            {type === "tcp" ? "3. ACK (Connected!) →" : "3. Payload →"}
          </text>
        </svg>
      )}

      {(type === "btree" || type === "acid") && (
        <svg viewBox="0 0 460 92" className="w-full h-24 min-w-[340px]">
          <rect x="150" y="10" width="160" height="24" rx="6" fill="#1e1b4b" stroke="#818cf8" strokeWidth="2" />
          <text x="230" y="26" textAnchor="middle" fill="#fff" fontSize="10" fontFamily="monospace">
            {type === "btree" ? "Root Keys [25 | 60]" : "Quorum / WAL Log"}
          </text>
          <line x1="190" y1="34" x2="90" y2="54" stroke="#475569" strokeWidth="2" />
          <line x1="270" y1="34" x2="370" y2="54" stroke="#475569" strokeWidth="2" />
          <rect x="20" y="54" width="140" height="26" rx="6" fill="#083344" stroke="#22d3ee" />
          <text x="90" y="71" textAnchor="middle" fill="#67e8f9" fontSize="10" fontFamily="monospace">
            {type === "btree" ? "Leaf < 25 (Disk)" : "CP: Consistent"}
          </text>
          <rect x="300" y="54" width="140" height="26" rx="6" fill="#064e3b" stroke="#34d399" />
          <text x="370" y="71" textAnchor="middle" fill="#6ee7b7" fontSize="10" fontFamily="monospace">
            {type === "btree" ? "Leaf ≥ 60 (O(log n))" : "AP: Available"}
          </text>
        </svg>
      )}
        </>
      )}
    </div>
  );
}

function RichText({ text }) {
  const lines = text.split("\n");
  return (
    <div className="text-[14px] text-slate-200/95 leading-[1.65] space-y-2">
      {lines.map((line, i) => {
        if (!line.trim()) return <div key={i} className="h-1" />;
        const parts = line.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
        return (
          <p key={i}>
            {parts.map((part, j) => {
              if (part.startsWith("**") && part.endsWith("**")) {
                return (
                  <strong key={j} className="font-semibold text-white">
                    {part.slice(2, -2)}
                  </strong>
                );
              }
              if (part.startsWith("`") && part.endsWith("`")) {
                return (
                  <code
                    key={j}
                    className="px-1.5 py-0.5 rounded bg-slate-800 text-cyan-300 text-xs font-mono"
                  >
                    {part.slice(1, -1)}
                  </code>
                );
              }
              return <React.Fragment key={j}>{part}</React.Fragment>;
            })}
          </p>
        );
      })}
    </div>
  );
}

function insertBSTNode(root, val) {
  if (!root) return { val, left: null, right: null };
  if (val < root.val) return { ...root, left: insertBSTNode(root.left, val) };
  if (val > root.val) return { ...root, right: insertBSTNode(root.right, val) };
  return root;
}

function inorderBST(root, res = []) {
  if (!root) return res;
  inorderBST(root.left, res);
  res.push(root.val);
  inorderBST(root.right, res);
  return res;
}

function buildSampleBST() {
  let root = null;
  [50, 30, 70, 20, 40, 60, 80].forEach((v) => {
    root = insertBSTNode(root, v);
  });
  return root;
}

const sleep = (ms) => new Promise((res) => setTimeout(res, ms));

export default function App() {
  const [xp, setXp] = useState(0);
  const [completedTopics, setCompletedTopics] = useState([]);
  const [quizTotal, setQuizTotal] = useState(0);
  const [quizCorrect, setQuizCorrect] = useState(0);
  const [streak, setStreak] = useState(0);

  const [activeTab, setActiveTab] = useState("chat");
  const [activeLab, setActiveLab] = useState("sorting");
  const [mode, setMode] = useState("tutor");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [topicSearch, setTopicSearch] = useState("");
  const [tierFilter, setTierFilter] = useState("All");
  const [monthFilter, setMonthFilter] = useState("All");
  const [toast, setToast] = useState("");

  const [messages, setMessages] = useState([
    {
      id: "welcome",
      role: "bot",
      tier: "Beginner",
      title: "CSensei — 3-Month (12-Week) CS Mastery",
      text: "Welcome to your **36-Quest, 12-Week Computer Science Roadmap**! Work from **Month 1 (Foundations)** through **Month 3 (Distributed Systems)** with **Visual Blueprints**, **Quiz Battles**, and the **CS Arena**.\n\nFilter by **Month 1–3** or **Beginner → Expert** on the left to begin!",
      visualType: "binary",
      followUps: ["Binary & Logic Gates", "Explain Hash Maps", "Quiz me", "Open CS Arena"]
    }
  ]);
  const [chatInput, setChatInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [lastTopicId, setLastTopicId] = useState(null);
  const chatEndRef = useRef(null);

  // Sorting Lab state
  const [sortAlgo, setSortAlgo] = useState("bubble");
  const [sortSize, setSortSize] = useState(22);
  const [sortSpeed, setSortSpeed] = useState(60);
  const [sortArray, setSortArray] = useState(() =>
    Array.from({ length: 22 }, () => Math.floor(Math.random() * 88) + 12)
  );
  const [comparingIndices, setComparingIndices] = useState([]);
  const [sortedIndices, setSortedIndices] = useState([]);
  const [sortStats, setSortStats] = useState({ comparisons: 0, swaps: 0 });
  const [sortingRunning, setSortingRunning] = useState(false);
  const sortCancelRef = useRef(false);

  // BST Lab state
  const [bstRoot, setBstRoot] = useState(() => buildSampleBST());
  const [bstInput, setBstInput] = useState("");
  const [bstStatus, setBstStatus] = useState("Insert numbers or search to trace O(log n) BST traversal.");
  const [bstHighlights, setBstHighlights] = useState([]);
  const [bstFound, setBstFound] = useState(null);

  // Big-O Lab state
  const [bigoMaxN, setBigoMaxN] = useState(30);

  // Binary & Bitwise Playground state
  const [bits, setBits] = useState([0, 0, 0, 0, 1, 1, 0, 1]);
  const [saveStatus, setSaveStatus] = useState("SAVED");
  const [confirmWipe, setConfirmWipe] = useState(false);
  const [hydrated, setHydrated] = useState(false);
  const [aiStatus, setAiStatus] = useState("AUTO");
  const [autoSpeak, setAutoSpeak] = useState(false);
  const [speakingId, setSpeakingId] = useState(null);
  const [cloudUser, setCloudUser] = useState(null);
  const [cloudModalOpen, setCloudModalOpen] = useState(false);
  const [authUsername, setAuthUsername] = useState("");
  const [authPin, setAuthPin] = useState("");
  const [authLoading, setAuthLoading] = useState(false);
  const [authError, setAuthError] = useState("");
  const [lastSyncedAt, setLastSyncedAt] = useState(null);

  const stopSpeech = () => {
    try {
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    } catch (e) { /* ignore */ }
    setSpeakingId(null);
  };

  const speakMessage = (msg) => {
    if (!msg || !msg.text) return;
    try {
      if (typeof window === "undefined" || !("speechSynthesis" in window)) {
        showToast("Spoken audio is not supported in this browser");
        return;
      }
      if (speakingId === msg.id) {
        stopSpeech();
        return;
      }
      window.speechSynthesis.cancel();
      const clean = `${msg.title ? msg.title + ". " : ""}${msg.text}`
        .replace(/\*\*/g, "")
        .replace(/`/g, "")
        .replace(/\n+/g, ". ");
      const utter = new SpeechSynthesisUtterance(clean);
      utter.rate = 1.02;
      utter.onend = () => setSpeakingId(null);
      utter.onerror = () => setSpeakingId(null);
      setSpeakingId(msg.id);
      window.speechSynthesis.speak(utter);
    } catch (e) {
      setSpeakingId(null);
    }
  };

  // Stack & Queue Lab state
  const [stackItems, setStackItems] = useState(["main()", "solve()"]);
  const [queueItems, setQueueItems] = useState(["Job-1", "Job-2"]);
  const [dsInput, setDsInput] = useState("");

  // Auto-Load saved progress & recent session
  useEffect(() => {
    try {
      const raw = localStorage.getItem("csensei_autosave_v2") || localStorage.getItem("csensei_react_progress_v1");
      if (raw) {
        const parsed = JSON.parse(raw);
        if (typeof parsed.xp === "number") setXp(parsed.xp);
        if (Array.isArray(parsed.completedTopics)) setCompletedTopics(parsed.completedTopics);
        if (typeof parsed.quizTotal === "number") setQuizTotal(parsed.quizTotal);
        if (typeof parsed.quizCorrect === "number") setQuizCorrect(parsed.quizCorrect);
        if (typeof parsed.streak === "number") setStreak(parsed.streak);
        if (parsed.mode) setMode(parsed.mode);
        if (parsed.lastTopicId) setLastTopicId(parsed.lastTopicId);
        if (Array.isArray(parsed.messages) && parsed.messages.length > 0) {
          setMessages(parsed.messages);
        }
        if (parsed.cloudUser && parsed.cloudUser.username && parsed.cloudUser.pin) {
          setCloudUser(parsed.cloudUser);
          fetch(
            `/api/progress?username=${encodeURIComponent(parsed.cloudUser.username)}&pin=${encodeURIComponent(parsed.cloudUser.pin)}`
          )
            .then((r) => (r.ok ? r.json() : null))
            .then((data) => {
              if (data?.progress) {
                const p = data.progress;
                if (typeof p.xp === "number") setXp(p.xp);
                if (Array.isArray(p.completedTopics)) setCompletedTopics(p.completedTopics);
                if (typeof p.quizTotal === "number") setQuizTotal(p.quizTotal);
                if (typeof p.quizCorrect === "number") setQuizCorrect(p.quizCorrect);
                if (typeof p.streak === "number") setStreak(p.streak);
                if (p.mode) setMode(p.mode);
                if (p.lastTopicId) setLastTopicId(p.lastTopicId);
                if (Array.isArray(p.messages) && p.messages.length > 0) setMessages(p.messages);
                setLastSyncedAt(new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }));
                setSaveStatus("CLOUD SYNCED");
              }
            })
            .catch(() => {});
        }
      }
    } catch (e) {
      /* ignore storage restrictions */
    }
    setHydrated(true);
  }, []);

  // Auto-Save progress locally & to cloud when signed in
  useEffect(() => {
    if (!hydrated) return;
    setSaveStatus(cloudUser ? "SYNCING..." : "SAVING...");
    const payload = {
      xp,
      completedTopics,
      quizTotal,
      quizCorrect,
      streak,
      mode,
      lastTopicId,
      messages: messages.slice(-100)
    };
    const timer = setTimeout(async () => {
      try {
        localStorage.setItem(
          "csensei_autosave_v2",
          JSON.stringify({ ...payload, cloudUser })
        );
      } catch (e) { /* ignore */ }

      if (cloudUser?.username && cloudUser?.pin) {
        try {
          const res = await fetch("/api/progress", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              username: cloudUser.username,
              pin: cloudUser.pin,
              progress: payload
            })
          });
          if (res.ok) {
            setSaveStatus("CLOUD SYNCED");
            setLastSyncedAt(new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }));
            return;
          }
        } catch (e) { /* fallback to local */ }
      }
      setSaveStatus("SAVED");
    }, 450);
    return () => clearTimeout(timer);
  }, [hydrated, xp, completedTopics, quizTotal, quizCorrect, streak, mode, lastTopicId, messages, cloudUser]);

  const handleCloudAuth = async (e) => {
    e.preventDefault();
    const uname = authUsername.trim().toLowerCase().replace(/[^a-z0-9_-]/g, "");
    const pin = authPin.trim();
    if (uname.length < 2) {
      setAuthError("Username must be at least 2 letters/numbers.");
      return;
    }
    if (pin.length < 4) {
      setAuthError("Enter a 4+ character PIN to protect your save.");
      return;
    }
    setAuthLoading(true);
    setAuthError("");
    try {
      const res = await fetch(
        `/api/progress?username=${encodeURIComponent(uname)}&pin=${encodeURIComponent(pin)}`
      );
      const data = await res.json();
      if (!res.ok) {
        setAuthError(data?.error || "Could not connect to cloud sync.");
        setAuthLoading(false);
        return;
      }
      if (data.progress) {
        const p = data.progress;
        if (typeof p.xp === "number") setXp(p.xp);
        if (Array.isArray(p.completedTopics)) setCompletedTopics(p.completedTopics);
        if (typeof p.quizTotal === "number") setQuizTotal(p.quizTotal);
        if (typeof p.quizCorrect === "number") setQuizCorrect(p.quizCorrect);
        if (typeof p.streak === "number") setStreak(p.streak);
        if (p.mode) setMode(p.mode);
        if (p.lastTopicId) setLastTopicId(p.lastTopicId);
        if (Array.isArray(p.messages) && p.messages.length > 0) setMessages(p.messages);
        showToast(`Loaded @${uname}'s cloud save!`);
      } else {
        await fetch("/api/progress", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            username: uname,
            pin,
            progress: {
              xp,
              completedTopics,
              quizTotal,
              quizCorrect,
              streak,
              mode,
              lastTopicId,
              messages: messages.slice(-100)
            }
          })
        });
        showToast(`Created cloud save for @${uname}!`);
      }
      setCloudUser({ username: uname, pin });
      setCloudModalOpen(false);
      setAuthPin("");
    } catch (err) {
      setAuthError("Cloud sync endpoint not reachable yet.");
    }
    setAuthLoading(false);
  };

  const handlePullCloudNow = async () => {
    if (!cloudUser?.username || !cloudUser?.pin) return;
    setAuthLoading(true);
    try {
      const res = await fetch(
        `/api/progress?username=${encodeURIComponent(cloudUser.username)}&pin=${encodeURIComponent(cloudUser.pin)}`
      );
      const data = await res.json();
      if (res.ok && data?.progress) {
        const p = data.progress;
        if (typeof p.xp === "number") setXp(p.xp);
        if (Array.isArray(p.completedTopics)) setCompletedTopics(p.completedTopics);
        if (typeof p.quizTotal === "number") setQuizTotal(p.quizTotal);
        if (typeof p.quizCorrect === "number") setQuizCorrect(p.quizCorrect);
        if (typeof p.streak === "number") setStreak(p.streak);
        if (p.mode) setMode(p.mode);
        if (p.lastTopicId) setLastTopicId(p.lastTopicId);
        if (Array.isArray(p.messages) && p.messages.length > 0) setMessages(p.messages);
        setLastSyncedAt(new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }));
        setSaveStatus("CLOUD SYNCED");
        showToast("Synced latest chats & progress!");
      }
    } catch (e) {
      showToast("Could not reach cloud sync");
    }
    setAuthLoading(false);
  };

  const handleCloudSignOut = () => {
    setCloudUser(null);
    setLastSyncedAt(null);
    setCloudModalOpen(false);
    showToast("Signed out of cloud sync");
  };

  const handleWipeProgress = () => {
    setXp(0);
    setCompletedTopics([]);
    setQuizTotal(0);
    setQuizCorrect(0);
    setStreak(0);
    setLastTopicId(null);
    setConfirmWipe(false);
    try {
      localStorage.removeItem("csensei_autosave_v2");
      localStorage.removeItem("csensei_react_progress_v1");
    } catch (e) { /* ignore */ }
    showToast("SAVE DATA WIPED");
  };

  useEffect(() => {
    if (activeTab === "chat") {
      chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isTyping]);

  useEffect(() => {
    if (activeTab === "chat") {
      chatEndRef.current?.scrollIntoView({ behavior: "auto" });
    }
  }, [activeTab]);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(""), 2400);
  };

  const copyCode = (text) => {
    if (navigator.clipboard?.writeText) {
      navigator.clipboard
        .writeText(text)
        .then(() => showToast("Code copied to clipboard"))
        .catch(() => fallbackCopy(text));
    } else {
      fallbackCopy(text);
    }
  };

  const fallbackCopy = (text) => {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      showToast("Code copied to clipboard");
    } catch (e) {
      showToast("Could not copy code");
    }
    document.body.removeChild(ta);
  };

  const totalTopics = useMemo(
    () => CURRICULUM.reduce((acc, g) => acc + g.topics.length, 0),
    []
  );

  const levelInfo =
    xp >= 600
      ? { num: 6, name: "Principal", min: 600, max: 1000 }
      : xp >= 400
      ? { num: 5, name: "Architect", min: 400, max: 600 }
      : xp >= 250
      ? { num: 4, name: "Senior", min: 250, max: 400 }
      : xp >= 120
      ? { num: 3, name: "Engineer", min: 120, max: 250 }
      : xp >= 50
      ? { num: 2, name: "Apprentice", min: 50, max: 120 }
      : { num: 1, name: "Novice", min: 0, max: 50 };
  const level = levelInfo.name;
  const xpProgressPct = Math.min(
    100,
    Math.round(((xp - levelInfo.min) / (levelInfo.max - levelInfo.min)) * 100)
  );

  const markTopicCompleted = (topicId) => {
    if (!completedTopics.includes(topicId)) {
      setCompletedTopics((prev) => [...prev, topicId]);
      setXp((prev) => prev + 20);
    }
  };

  const buildQuizMessage = (preferredTopicId = null) => {
    let pool = QUIZZES;
    if (preferredTopicId) {
      const filtered = QUIZZES.filter((q) => q.topicId === preferredTopicId);
      if (filtered.length > 0) pool = filtered;
    }
    const quiz = pool[Math.floor(Math.random() * pool.length)];
    const topic = findTopicById(quiz.topicId);
    return {
      id: `bot-${Date.now()}-${Math.random()}`,
      role: "bot",
      tier: topic?.tier || "Beginner",
      title: "Quick CS Check",
      text: quiz.question,
      quiz,
      selectedOption: null
    };
  };

  const buildTopicResponse = (topic, currentMode = mode) => {
    const nextTopic = getNextTopic(topic.id);
    if (currentMode === "socratic") {
      return {
        id: `bot-${Date.now()}`,
        role: "bot",
        tier: topic.tier,
        title: `${topic.title} (Socratic Guide)`,
        visualType: topic.visualType,
        text: `${topic.analogy}\n\nBefore I give the full breakdown: **What problem do you think ${topic.title} solves better than a simpler approach?** Reply with your guess, or type \`reveal\`!`,
        topicId: topic.id,
        followUps: ["Reveal full explanation", `Show ${topic.codeLang} code`, "Quiz me on this"]
      };
    }

    if (currentMode === "code") {
      return {
        id: `bot-${Date.now()}`,
        role: "bot",
        tier: topic.tier,
        title: `${topic.title} — Code & Complexity`,
        text: `**Complexity:** ${topic.complexity}`,
        code: topic.code,
        codeLang: topic.codeLang,
        topicId: topic.id,
        followUps: ["Explain the intuition", "Quiz me on this", `Next: ${nextTopic.title}`]
      };
    }

    if (currentMode === "quiz") {
      return buildQuizMessage(topic.id);
    }

    return {
      id: `bot-${Date.now()}`,
      role: "bot",
      tier: topic.tier,
      title: topic.title,
      visualType: topic.visualType,
      text: `${topic.explanation}\n\n**Mental Model:** ${topic.analogy}\n\n**Complexity / Specs:** ${topic.complexity}`,
      code: topic.code,
      codeLang: topic.codeLang,
      topicId: topic.id,
      followUps: ["Quiz me on this", `Next: ${nextTopic.title}`, "Open CS Arena"]
    };
  };

  const generateBotResponse = (rawInput) => {
    const input = rawInput.trim().toLowerCase();

    if (input.startsWith("next:")) {
      const nextTitle = rawInput.slice(5).trim().toLowerCase();
      const flat = CURRICULUM.flatMap((g) => g.topics);
      const found = flat.find((t) => t.title.toLowerCase() === nextTitle);
      if (found) {
        setLastTopicId(found.id);
        markTopicCompleted(found.id);
        return buildTopicResponse(found);
      }
    }

    if ((input === "reveal" || input === "reveal full explanation") && lastTopicId) {
      const topic = findTopicById(lastTopicId);
      if (topic) {
        return {
          id: `bot-${Date.now()}`,
          role: "bot",
          tier: topic.tier,
          title: topic.title,
          visualType: topic.visualType,
          text: `${topic.explanation}\n\n**Complexity / Specs:** ${topic.complexity}`,
          code: topic.code,
          codeLang: topic.codeLang,
          followUps: ["Quiz me on this"]
        };
      }
    }

    if (input.includes("explain the intuition") && lastTopicId) {
      const topic = findTopicById(lastTopicId);
      if (topic) {
        return {
          id: `bot-${Date.now()}`,
          role: "bot",
          tier: topic.tier,
          title: `${topic.title} — Visual Intuition`,
          visualType: topic.visualType,
          text: `${topic.explanation}\n\n**Mental Model:** ${topic.analogy}`
        };
      }
    }

    if (input.includes("show") && input.includes("code") && lastTopicId) {
      const topic = findTopicById(lastTopicId);
      if (topic) {
        return {
          id: `bot-${Date.now()}`,
          role: "bot",
          tier: topic.tier,
          title: `${topic.title} — Implementation`,
          text: `Here is a clean **${topic.codeLang}** implementation:`,
          code: topic.code,
          codeLang: topic.codeLang
        };
      }
    }

    if (input.includes("quiz") || input.includes("test me") || input.includes("practice")) {
      const matched = matchTopic(input);
      return buildQuizMessage(matched ? matched.id : input.includes("this") ? lastTopicId : null);
    }

    const topic = matchTopic(input);
    if (topic) {
      setLastTopicId(topic.id);
      markTopicCompleted(topic.id);
      return buildTopicResponse(topic);
    }

    if (mode === "socratic" && lastTopicId) {
      const lastTopic = findTopicById(lastTopicId);
      if (lastTopic) {
        return {
          id: `bot-${Date.now()}`,
          role: "bot",
          tier: lastTopic.tier,
          title: "Good thinking!",
          visualType: lastTopic.visualType,
          text: `Nice reasoning on **${lastTopic.title}**! Here's the core takeaway:\n\n${lastTopic.explanation}`,
          code: lastTopic.code,
          codeLang: lastTopic.codeLang,
          followUps: ["Quiz me on this"]
        };
      }
    }

    return {
      id: `bot-${Date.now()}`,
      role: "bot",
      tier: "Beginner",
      title: "Pick Your Quest",
      text: "Explore any of the **36 lessons across 12 weeks** in the **Quest Map**! Try asking about **Binary & Logic Gates**, **Pointers**, **Hash Maps**, **Quick Sort**, **Dijkstra**, **Mutexes & Deadlocks**, **TLS**, or **Raft Consensus**.",
      followUps: ["Binary & Logic Gates", "Big-O Complexity", "Quiz me"]
    };
  };

  const handleUserMessage = async (text) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    if (trimmed === "Open CS Lab" || trimmed === "Open CS Arena") {
      setActiveTab("lab");
      return;
    }

    const userMsg = { id: `user-${Date.now()}`, role: "user", text: trimmed };
    setMessages((prev) => [...prev, userMsg]);
    setIsTyping(true);

    const lower = trimmed.toLowerCase();
    const isBuiltInCommand =
      lower.startsWith("next:") ||
      lower.includes("quiz") ||
      lower.includes("test me") ||
      lower === "reveal" ||
      lower === "reveal full explanation";

    if (!isBuiltInCommand) {
      try {
        const currentTopic = lastTopicId ? findTopicById(lastTopicId) : null;
        const res = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            message: trimmed,
            mode,
            topicTitle: currentTopic?.title || null,
            history: messages.slice(-6).map((m) => ({
              role: m.role === "user" ? "user" : "model",
              text: m.text || ""
            }))
          })
        });
        if (res.ok) {
          const data = await res.json();
          if (data && data.reply) {
            setAiStatus("GEMINI LIVE");
            const matched = matchTopic(trimmed);
            if (matched) {
              setLastTopicId(matched.id);
              markTopicCompleted(matched.id);
            }
            setIsTyping(false);
            const aiMsg = {
              id: `bot-${Date.now()}`,
              role: "bot",
              tier: matched?.tier || currentTopic?.tier || "AI",
              title: data.title || "CSensei AI (Gemini)",
              visualType: matched?.visualType || currentTopic?.visualType || "graph",
              complexity: matched?.complexity || currentTopic?.complexity || null,
              text: data.reply,
              code: data.code || null,
              codeLang: data.codeLang || null,
              followUps: ["Quiz me on this", "Open CS Arena"]
            };
            setMessages((prev) => [...prev, aiMsg]);
            if (autoSpeak) speakMessage(aiMsg);
            return;
          }
        }
      } catch (e) {
        /* Fallback to built-in CS engine */
      }
      setAiStatus("LOCAL ENGINE");
    }

    setTimeout(() => {
      const botMsg = generateBotResponse(trimmed);
      setIsTyping(false);
      setMessages((prev) => [...prev, botMsg]);
      if (autoSpeak) speakMessage(botMsg);
    }, 240);
  };

  const handleSelectTopic = (topic) => {
    setActiveTab("chat");
    setSidebarOpen(false);
    setLastTopicId(topic.id);
    markTopicCompleted(topic.id);

    const userMsg = {
      id: `user-${Date.now()}`,
      role: "user",
      text: `Teach me ${topic.title} (${topic.tier})`
    };
    setMessages((prev) => [...prev, userMsg]);
    setIsTyping(true);

    setTimeout(() => {
      const botMsg = buildTopicResponse(topic);
      setIsTyping(false);
      setMessages((prev) => [...prev, botMsg]);
      if (autoSpeak) speakMessage(botMsg);
    }, 240);
  };

  const handleAnswerQuiz = (msgId, optionIdx) => {
    setMessages((prev) =>
      prev.map((m) => {
        if (m.id !== msgId || m.selectedOption !== null) return m;
        setQuizTotal((t) => t + 1);
        if (optionIdx === m.quiz.correct) {
          setQuizCorrect((c) => c + 1);
          setStreak((s) => s + 1);
          setXp((x) => x + 25);
        } else {
          setStreak(0);
        }
        return { ...m, selectedOption: optionIdx };
      })
    );
  };

  const handleExportNotes = () => {
    const md = messages
      .map((m) => {
        if (m.role === "user") return `### You\n${m.text}\n`;
        let out = `### ${m.title || "CSensei"}\n${m.text || ""}\n`;
        if (m.code) out += `\n\`\`\`${(m.codeLang || "").toLowerCase()}\n${m.code}\n\`\`\`\n`;
        return out;
      })
      .join("\n---\n\n");

    const blob = new Blob([`# CSensei 3-Month Study Notes\n\n${md}`], { type: "text/markdown" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "csensei_study_notes.md";
    a.click();
    URL.revokeObjectURL(url);
    showToast("Study notes exported");
  };

  const handleResetChat = () => {
    setLastTopicId(null);
    setMessages([
      {
        id: `welcome-${Date.now()}`,
        role: "bot",
        tier: "Beginner",
        title: "CSensei — 3-Month (12-Week) CS Mastery",
        text: "Chat cleared! Pick any quest from **Week 1** to **Week 12** in the Quest Map or ask a question below.",
        followUps: ["Binary & Logic Gates", "Explain Hash Maps", "Quiz me", "Open CS Arena"]
      }
    ]);
    showToast("Chat cleared");
  };

  // Sorting Lab Logic
  const shuffleSortArray = (size = sortSize) => {
    if (sortingRunning) return;
    setSortArray(Array.from({ length: size }, () => Math.floor(Math.random() * 88) + 12));
    setComparingIndices([]);
    setSortedIndices([]);
    setSortStats({ comparisons: 0, swaps: 0 });
  };

  const runSort = async () => {
    if (sortingRunning) return;
    setSortingRunning(true);
    sortCancelRef.current = false;
    const arr = [...sortArray];
    const n = arr.length;
    let comparisons = 0;
    let swaps = 0;
    const getDelay = () => Math.max(8, 210 - sortSpeed);

    if (sortAlgo === "bubble") {
      const done = [];
      for (let i = 0; i < n; i++) {
        for (let j = 0; j < n - i - 1; j++) {
          if (sortCancelRef.current) return;
          comparisons++;
          setComparingIndices([j, j + 1]);
          setSortStats({ comparisons, swaps });
          await sleep(getDelay());
          if (arr[j] > arr[j + 1]) {
            [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
            swaps++;
            setSortArray([...arr]);
          }
        }
        done.push(n - i - 1);
        setSortedIndices([...done]);
      }
    } else if (sortAlgo === "selection") {
      const done = [];
      for (let i = 0; i < n; i++) {
        let minIdx = i;
        for (let j = i + 1; j < n; j++) {
          comparisons++;
          setComparingIndices([minIdx, j]);
          setSortStats({ comparisons, swaps });
          await sleep(getDelay());
          if (arr[j] < arr[minIdx]) minIdx = j;
        }
        if (minIdx !== i) {
          [arr[i], arr[minIdx]] = [arr[minIdx], arr[i]];
          swaps++;
          setSortArray([...arr]);
        }
        done.push(i);
        setSortedIndices([...done]);
      }
    } else if (sortAlgo === "insertion") {
      for (let i = 1; i < n; i++) {
        let key = arr[i];
        let j = i - 1;
        while (j >= 0 && arr[j] > key) {
          comparisons++;
          arr[j + 1] = arr[j];
          swaps++;
          setSortArray([...arr]);
          setComparingIndices([j, j + 1]);
          setSortStats({ comparisons, swaps });
          await sleep(getDelay());
          j--;
        }
        comparisons++;
        arr[j + 1] = key;
        setSortArray([...arr]);
      }
    } else if (sortAlgo === "quick") {
      const qs = async (lo, hi) => {
        if (lo >= hi) return;
        const pivot = arr[hi];
        let i = lo;
        for (let j = lo; j < hi; j++) {
          comparisons++;
          setComparingIndices([j, hi]);
          setSortStats({ comparisons, swaps });
          await sleep(getDelay());
          if (arr[j] < pivot) {
            [arr[i], arr[j]] = [arr[j], arr[i]];
            swaps++;
            setSortArray([...arr]);
            i++;
          }
        }
        [arr[i], arr[hi]] = [arr[hi], arr[i]];
        swaps++;
        setSortArray([...arr]);
        await qs(lo, i - 1);
        await qs(i + 1, hi);
      };
      await qs(0, n - 1);
    }

    setComparingIndices([]);
    setSortedIndices(Array.from({ length: n }, (_, i) => i));
    setSortStats({ comparisons, swaps });
    setSortingRunning(false);
  };

  // BST SVG Layout
  const bstLayout = useMemo(() => {
    const edges = [];
    const nodes = [];
    const layout = (node, x, y, dx) => {
      if (!node) return;
      nodes.push({ val: node.val, x, y });
      if (node.left) {
        const lx = x - dx;
        const ly = y + 58;
        edges.push({ x1: x, y1: y, x2: lx, y2: ly });
        layout(node.left, lx, ly, Math.max(24, dx * 0.52));
      }
      if (node.right) {
        const rx = x + dx;
        const ry = y + 58;
        edges.push({ x1: x, y1: y, x2: rx, y2: ry });
        layout(node.right, rx, ry, Math.max(24, dx * 0.52));
      }
    };
    layout(bstRoot, 350, 34, 145);
    return { edges, nodes, inorder: inorderBST(bstRoot) };
  }, [bstRoot]);

  const handleBstInsert = () => {
    const val = parseInt(bstInput, 10);
    if (isNaN(val) || val < 1 || val > 99) {
      showToast("Enter a number between 1 and 99");
      return;
    }
    setBstRoot((prev) => insertBSTNode(prev, val));
    setBstInput("");
    setBstHighlights([]);
    setBstFound(null);
    setBstStatus(`Inserted ${val}.`);
  };

  const handleBstSearch = async () => {
    const target = parseInt(bstInput, 10);
    if (isNaN(target)) {
      showToast("Enter a number to search");
      return;
    }
    let curr = bstRoot;
    const visited = [];
    setBstFound(null);
    while (curr) {
      visited.push(curr.val);
      setBstHighlights([...visited]);
      if (curr.val === target) {
        setBstFound(target);
        setBstStatus(`Found ${target} in ${visited.length} step(s)!`);
        return;
      }
      await sleep(340);
      curr = target < curr.val ? curr.left : curr.right;
    }
    setBstStatus(`${target} not found (checked ${visited.length} node(s)).`);
  };

  const bigoData = useMemo(() => {
    const step = bigoMaxN > 50 ? 2 : 1;
    const pts = [];
    for (let n = 1; n <= bigoMaxN; n += step) {
      pts.push({
        n,
        "O(1)": 1,
        "O(log n)": Number(Math.log2(n).toFixed(2)),
        "O(n)": n,
        "O(n log n)": Number((n * Math.log2(n)).toFixed(1)),
        "O(n²)": n * n
      });
    }
    return pts;
  }, [bigoMaxN]);

  const decimalVal = useMemo(
    () => bits.reduce((acc, b, idx) => acc + b * Math.pow(2, 7 - idx), 0),
    [bits]
  );

  return (
    <div className="bg-[#09090f] text-slate-100 h-[100dvh] overflow-hidden flex flex-col font-sans selection:bg-indigo-500/30 selection:text-indigo-200">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600;700&display=swap');
        body, .font-sans {
          font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif;
        }
        code, pre, .font-mono {
          font-family: 'JetBrains Mono', monospace;
        }
        .studio-bg {
          background-color: #09090f;
          background-image:
            radial-gradient(ellipse 70% 45% at 50% 0%, rgba(99, 102, 241, 0.12), transparent),
            radial-gradient(ellipse 50% 40% at 85% 90%, rgba(14, 165, 233, 0.08), transparent);
        }
        .glass-card {
          background: rgba(19, 21, 32, 0.85);
          backdrop-filter: blur(12px);
          border: 1px solid rgba(255, 255, 255, 0.08);
          box-shadow: 0 8px 30px rgba(0, 0, 0, 0.32);
        }
        .msg-in {
          animation: msgFadeUp 0.2s cubic-bezier(0.16, 1, 0.3, 1);
        }
        @keyframes msgFadeUp {
          from { opacity: 0; transform: translateY(6px); }
          to { opacity: 1; transform: translateY(0); }
        }
        ::-webkit-scrollbar { width: 6px; height: 6px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: rgba(148, 163, 184, 0.2); border-radius: 9999px; }
        ::-webkit-scrollbar-thumb:hover { background: rgba(148, 163, 184, 0.35); }
      `}</style>

      {/* Top Glass Header */}
      <header className="h-14 border-b border-white/10 bg-[#0d0f18]/90 backdrop-blur-md flex items-center justify-between px-3 sm:px-5 shrink-0 z-20">
        <div className="flex items-center gap-2.5 min-w-0">
          <button
            type="button"
            onClick={() => setSidebarOpen((v) => !v)}
            className="lg:hidden p-2 rounded-xl bg-white/5 border border-white/10 text-slate-300 hover:text-white hover:bg-white/10 transition flex items-center justify-center"
            aria-label="Toggle Quest Map"
          >
            <PanelLeft className="w-4 h-4" />
          </button>
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-indigo-500 via-violet-500 to-cyan-400 flex items-center justify-center shadow-lg shadow-indigo-500/25 shrink-0">
            <Terminal className="w-4 h-4 text-white stroke-[2.5]" />
          </div>
          <div className="flex items-center gap-2 min-w-0">
            <h1 className="text-sm sm:text-base font-bold tracking-tight text-white truncate">
              CSensei
            </h1>
            <span className="hidden sm:inline-flex px-2 py-0.5 rounded-full text-[10px] font-semibold bg-indigo-500/15 text-indigo-300 border border-indigo-400/25">
              Lv.{levelInfo.num} {level}
            </span>
          </div>
        </div>

        {/* Mode Switcher */}
        <div className="flex items-center bg-black/40 p-1 rounded-xl border border-white/10 gap-1">
          <button
            type="button"
            onClick={() => setActiveTab("chat")}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
              activeTab === "chat"
                ? "bg-indigo-600 text-white shadow-md shadow-indigo-600/30"
                : "text-slate-400 hover:text-white"
            }`}
          >
            <MessageSquare className="w-3.5 h-3.5" />
            <span className="hidden xs:inline sm:inline">Tutor Chat</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("lab")}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
              activeTab === "lab"
                ? "bg-sky-600 text-white shadow-md shadow-sky-600/30"
                : "text-slate-400 hover:text-white"
            }`}
          >
            <FlaskConical className="w-3.5 h-3.5" />
            <span className="hidden xs:inline sm:inline">CS Arena</span>
          </button>
        </div>

        {/* HUD Stats & Actions */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={() => {
              setAuthError("");
              setAuthUsername(cloudUser?.username || "");
              setCloudModalOpen(true);
            }}
            className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border text-xs font-semibold transition ${
              cloudUser
                ? "bg-emerald-500/15 border-emerald-400/35 text-emerald-300 hover:bg-emerald-500/25"
                : "bg-white/5 border-white/10 text-slate-200 hover:bg-white/10"
            }`}
            title="Sync progress across PC & Phone"
          >
            {cloudUser ? <Cloud className="w-3.5 h-3.5 text-emerald-400" /> : <User className="w-3.5 h-3.5 text-indigo-300" />}
            <span className="hidden sm:inline">{cloudUser ? `@${cloudUser.username}` : "Sync Save"}</span>
          </button>
          <div className="hidden xl:flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-[11px] font-medium text-emerald-300">
            <Save className="w-3 h-3" />
            <span>{saveStatus === "SAVED" ? "Saved" : saveStatus === "CLOUD SYNCED" ? "Cloud Synced" : saveStatus}</span>
          </div>
          {streak > 0 && (
            <div className="flex items-center gap-1 bg-orange-500/15 border border-orange-400/30 px-2.5 py-1 rounded-full text-xs font-semibold text-orange-300">
              <Flame className="w-3.5 h-3.5 text-orange-400" />
              <span>{streak}</span>
            </div>
          )}
          <div className="hidden md:flex items-center gap-2.5 bg-white/5 px-3 py-1.5 rounded-xl border border-white/10 text-xs">
            <Zap className="w-3.5 h-3.5 text-amber-400 shrink-0" />
            <div className="flex flex-col min-w-[92px]">
              <div className="flex items-center justify-between gap-2 text-[10px] leading-none mb-1">
                <span className="font-bold text-amber-300">{xp} XP</span>
                <span className="text-slate-400">{xpProgressPct}%</span>
              </div>
              <div className="w-full h-1.5 rounded-full bg-white/10 overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-amber-400 to-orange-400 transition-all duration-300"
                  style={{ width: `${xpProgressPct}%` }}
                />
              </div>
            </div>
          </div>
          <button
            type="button"
            onClick={handleExportNotes}
            title="Export Study Log (.md)"
            className="p-2 rounded-xl bg-white/5 border border-white/10 text-slate-300 hover:text-white hover:bg-white/10 transition"
          >
            <Download className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={handleResetChat}
            title="Clear Chat"
            className="p-2 rounded-xl bg-white/5 border border-white/10 text-slate-300 hover:text-rose-300 hover:border-rose-500/30 hover:bg-rose-500/10 transition"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* Mobile Compact XP & Auto-Save Strip */}
      <div className="md:hidden bg-[#0d0f18] border-b border-white/10 px-3.5 py-1.5 flex items-center justify-between text-[11px] shrink-0">
        <div className="flex items-center gap-2">
          <span className="text-indigo-300 font-semibold">Lv.{levelInfo.num} {level}</span>
          <span className="text-slate-600">•</span>
          <span className="text-amber-300 font-semibold">{xp} XP</span>
          <span className="text-slate-600">•</span>
          <span className="text-emerald-400 font-medium">{completedTopics.length}/{totalTopics}</span>
        </div>
        <div className="flex items-center gap-1 text-emerald-400/90">
          <Save className="w-3 h-3" />
          <span>{saveStatus === "SAVED" ? "Saved" : saveStatus}</span>
        </div>
      </div>

      {/* Main Workspace */}
      <div className="flex-1 flex overflow-hidden relative">
        {sidebarOpen && (
          <div
            onClick={() => setSidebarOpen(false)}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm z-20 lg:hidden"
          />
        )}

        {/* 12-Week Curriculum Sidebar */}
        <aside
          className={`fixed lg:static inset-y-0 left-0 w-72 max-w-[85vw] bg-[#0c0e17] border-r border-white/10 flex flex-col z-30 transform transition-transform duration-200 ease-out pt-14 lg:pt-0 ${
            sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
          }`}
        >
          <div className="p-3.5 border-b border-white/10 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold tracking-wide text-slate-200 flex items-center gap-1.5">
                <Trophy className="w-3.5 h-3.5 text-amber-400" />
                3-Month Roadmap
              </span>
              <div className="flex items-center gap-2">
                <span className="text-xs text-emerald-400 font-semibold">
                  {completedTopics.length}/{totalTopics}
                </span>
                <button
                  type="button"
                  onClick={() => setSidebarOpen(false)}
                  className="lg:hidden text-slate-400 hover:text-white p-1 rounded-lg"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>
            <div className="w-full h-1.5 rounded-full bg-white/10 overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-cyan-400 transition-all duration-300"
                style={{ width: `${totalTopics ? Math.round((completedTopics.length / totalTopics) * 100) : 0}%` }}
              />
            </div>

            <div className="flex items-center gap-1 bg-black/30 p-1 rounded-xl border border-white/5">
              <Calendar className="w-3.5 h-3.5 text-slate-400 shrink-0 ml-1.5 mr-0.5" />
              {MONTHS.map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setMonthFilter(m)}
                  className={`flex-1 py-1 rounded-lg text-[11px] font-semibold transition ${
                    monthFilter === m
                      ? "bg-indigo-600 text-white shadow-sm"
                      : "text-slate-400 hover:text-slate-200"
                  }`}
                >
                  {m === "All" ? "All" : m.replace("Month ", "M")}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap gap-1">
              {TIERS.map((tier) => (
                <button
                  key={tier}
                  type="button"
                  onClick={() => setTierFilter(tier)}
                  className={`px-2 py-0.5 rounded-full text-[10px] font-semibold border transition ${
                    tierFilter === tier
                      ? "bg-white/15 text-white border-white/25"
                      : "bg-transparent text-slate-400 border-white/10 hover:text-slate-200"
                  }`}
                >
                  {tier === "Intermediate" ? "Interm." : tier}
                </button>
              ))}
            </div>

            <div className="relative">
              <Search className="w-3.5 h-3.5 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={topicSearch}
                onChange={(e) => setTopicSearch(e.target.value)}
                placeholder="Search 36 lessons..."
                className="w-full bg-black/40 border border-white/10 rounded-xl pl-8 pr-3 py-1.5 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-indigo-400/60 transition"
              />
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-3 space-y-4">
            {CURRICULUM.map((group) => {
              if (monthFilter !== "All" && group.month !== monthFilter) return null;
              const q = topicSearch.trim().toLowerCase();
              const filtered = group.topics.filter(
                (t) =>
                  (tierFilter === "All" || t.tier === tierFilter) &&
                  (!q || t.title.toLowerCase().includes(q) || t.summary.toLowerCase().includes(q))
              );
              if (filtered.length === 0) return null;

              return (
                <div key={group.category}>
                  <div className="flex items-center justify-between px-1.5 mb-2 text-[11px] font-semibold text-slate-400">
                    <span className="flex items-center gap-1.5 truncate text-slate-300">
                      <CategoryIcon name={group.icon} />
                      <span className="truncate">{group.category}</span>
                    </span>
                    <span className="text-[10px] text-slate-500 shrink-0">{group.month.replace("Month ", "M")}</span>
                  </div>
                  <div className="space-y-1">
                    {filtered.map((topic) => {
                      const isDone = completedTopics.includes(topic.id);
                      const isActive = lastTopicId === topic.id;
                      return (
                        <button
                          key={topic.id}
                          type="button"
                          onClick={() => handleSelectTopic(topic)}
                          className={`w-full text-left px-2.5 py-2 rounded-xl border transition flex items-start gap-2.5 ${
                            isActive
                              ? "bg-indigo-600/20 border-indigo-400/50 text-white shadow-sm"
                              : isDone
                              ? "bg-emerald-500/5 border-emerald-500/20 hover:border-emerald-400/40 text-slate-200"
                              : "bg-white/[0.02] border-transparent hover:bg-white/[0.05] hover:border-white/10 text-slate-300"
                          }`}
                        >
                          <span className={`mt-0.5 shrink-0 ${isDone ? "text-emerald-400" : "text-slate-600"}`}>
                            {isDone ? <CheckCircle2 className="w-3.5 h-3.5" /> : <Circle className="w-3.5 h-3.5" />}
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="flex items-center justify-between gap-1.5">
                              <span className="text-xs font-semibold leading-snug truncate">{topic.title}</span>
                              <span className={`text-[9px] font-semibold px-1.5 py-0.5 border shrink-0 ${TIER_BADGE[topic.tier]}`}>
                                {topic.tier.slice(0, 3)}
                              </span>
                            </span>
                            <span className="block text-[11px] text-slate-400/80 truncate mt-0.5">{topic.summary}</span>
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="p-3 border-t border-white/10 bg-[#090b12] text-xs space-y-2">
            <div className="flex items-center justify-between text-slate-400 text-[11px]">
              <span>Quiz Accuracy</span>
              <span className="text-emerald-400 font-semibold">
                {quizTotal > 0 ? `${Math.round((quizCorrect / quizTotal) * 100)}% (${quizCorrect}/${quizTotal})` : "—"}
              </span>
            </div>
            {!confirmWipe ? (
              <button
                type="button"
                onClick={() => setConfirmWipe(true)}
                className="w-full py-1.5 rounded-lg text-[11px] text-slate-400 hover:text-rose-300 bg-white/[0.03] hover:bg-rose-500/10 border border-white/10 hover:border-rose-500/30 transition"
              >
                Reset Saved Progress
              </button>
            ) : (
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={handleWipeProgress}
                  className="flex-1 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-500 text-white text-[11px] font-semibold transition"
                >
                  Confirm Reset
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmWipe(false)}
                  className="flex-1 py-1.5 rounded-lg bg-white/10 hover:bg-white/15 text-slate-200 text-[11px] transition"
                >
                  Cancel
                </button>
              </div>
            )}
          </div>
        </aside>

        {/* Center Workspace */}
        <main className="flex-1 flex flex-col min-w-0 studio-bg relative overflow-hidden">
          {activeTab === "chat" ? (
            <section className="flex-1 flex flex-col h-full overflow-hidden">
              {/* Sub-header: Teaching Stance & AI Status */}
              <div className="px-3 sm:px-6 py-2 border-b border-white/10 bg-[#0d0f18]/60 backdrop-blur-sm flex items-center justify-between gap-2 overflow-x-auto shrink-0">
                <div className="flex items-center gap-1.5 shrink-0">
                  <span className="text-[11px] text-slate-400 mr-1 hidden sm:inline">Mode:</span>
                  {[
                    ["tutor", "Visual"],
                    ["socratic", "Socratic"],
                    ["code", "Code"],
                    ["quiz", "Quiz"]
                  ].map(([id, label]) => (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setMode(id)}
                      className={`px-3 py-1 rounded-full text-xs font-semibold border transition ${
                        mode === id
                          ? "bg-indigo-600/25 text-indigo-200 border-indigo-400/50"
                          : "bg-white/[0.03] text-slate-400 hover:text-slate-200 border-white/10"
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => {
                      if (autoSpeak) stopSpeech();
                      setAutoSpeak((v) => !v);
                    }}
                    title="Combine visual aids with spoken lecture"
                    className={`inline-flex items-center gap-1.5 text-[11px] font-semibold px-2.5 py-1 rounded-full border transition ${
                      autoSpeak
                        ? "bg-amber-500/15 text-amber-300 border-amber-400/40"
                        : "bg-white/[0.03] text-slate-400 hover:text-slate-200 border-white/10"
                    }`}
                  >
                    <Volume2 className="w-3 h-3" />
                    <span>{autoSpeak ? "Audio Lecture: ON" : "Audio Lecture"}</span>
                  </button>
                  <span
                    className={`inline-flex items-center gap-1.5 text-[11px] font-semibold px-2.5 py-0.5 rounded-full border ${
                      aiStatus === "GEMINI LIVE"
                        ? "bg-emerald-500/15 text-emerald-300 border-emerald-400/30"
                        : "bg-white/5 text-slate-300 border-white/10"
                    }`}
                  >
                    <span
                      className={`w-1.5 h-1.5 rounded-full ${
                        aiStatus === "GEMINI LIVE" ? "bg-emerald-400 animate-pulse" : "bg-sky-400"
                      }`}
                    />
                    {aiStatus === "GEMINI LIVE" ? "Gemini Live" : "AI Ready"}
                  </span>
                  <span className="text-[11px] text-slate-400 hidden md:inline">{MODE_HINTS[mode]}</span>
                </div>
              </div>

              {/* Chat Feed */}
              <div className="flex-1 overflow-y-auto px-3 sm:px-6 py-5 space-y-5">
                <div className="max-w-3xl mx-auto space-y-5">
                  {messages.map((msg) => (
                    <div key={msg.id} className={`msg-in flex ${msg.role === "user" ? "justify-end" : "justify-start items-start gap-3"}`}>
                      {msg.role === "user" ? (
                        <div className="max-w-[85%] sm:max-w-lg bg-gradient-to-br from-indigo-600 to-violet-600 text-white px-4 py-2.5 rounded-2xl rounded-tr-sm text-sm font-medium shadow-lg shadow-indigo-950/40">
                          {msg.text}
                        </div>
                      ) : (
                        <>
                          <div className="hidden sm:flex w-8 h-8 rounded-xl bg-gradient-to-br from-indigo-500/20 to-cyan-500/20 border border-indigo-400/30 items-center justify-center shrink-0 mt-0.5">
                            <Sparkles className="w-4 h-4 text-indigo-300" />
                          </div>
                          <div className="flex-1 min-w-0 glass-card rounded-2xl rounded-tl-sm p-4 sm:p-5 space-y-3.5">
                            {(msg.title || msg.tier) && (
                              <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-white/10">
                                {msg.title && (
                                  <div className="flex items-center gap-2 text-sm font-bold text-white min-w-0">
                                    {msg.quiz ? (
                                      <Swords className="w-4 h-4 text-amber-400 shrink-0" />
                                    ) : (
                                      <Sparkles className="w-4 h-4 text-indigo-400 shrink-0 sm:hidden" />
                                    )}
                                    <span className="truncate">{msg.title}</span>
                                  </div>
                                )}
                                <div className="flex items-center gap-1.5 shrink-0">
                                  {msg.text && (
                                    <button
                                      type="button"
                                      onClick={() => speakMessage(msg)}
                                      title="Listen to spoken lecture"
                                      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold border transition ${
                                        speakingId === msg.id
                                          ? "bg-amber-500/20 text-amber-300 border-amber-400/40"
                                          : "bg-white/5 text-slate-400 hover:text-white border-white/10"
                                      }`}
                                    >
                                      {speakingId === msg.id ? <Square className="w-2.5 h-2.5" /> : <Volume2 className="w-3 h-3" />}
                                      <span>{speakingId === msg.id ? "Stop" : "Listen"}</span>
                                    </button>
                                  )}
                                  {msg.tier && (
                                    <span className={`text-[10px] font-semibold px-2 py-0.5 border shrink-0 ${TIER_BADGE[msg.tier] || TIER_BADGE.Beginner}`}>
                                      {msg.tier}
                                    </span>
                                  )}
                                </div>
                              </div>
                            )}

                            {msg.visualType && (
                              <TopicVisual
                                type={msg.visualType}
                                title={msg.title}
                                complexity={msg.complexity}
                              />
                            )}
                            {msg.text && <RichText text={msg.text} />}

                            {msg.code && (
                              <div className="rounded-xl border border-white/10 bg-[#06070c] overflow-hidden">
                                <div className="flex items-center justify-between px-3.5 py-2 bg-white/[0.03] border-b border-white/10 text-[11px] text-slate-400">
                                  <span className="text-sky-300 font-mono font-semibold">{msg.codeLang || "Code"}</span>
                                  <button
                                    type="button"
                                    onClick={() => copyCode(msg.code)}
                                    className="flex items-center gap-1.5 px-2 py-0.5 rounded-md hover:bg-white/10 hover:text-white transition"
                                  >
                                    <Copy className="w-3 h-3" />
                                    <span>Copy</span>
                                  </button>
                                </div>
                                <pre className="p-3.5 text-xs text-slate-200 overflow-x-auto leading-relaxed font-mono">
                                  <code>{msg.code}</code>
                                </pre>
                              </div>
                            )}

                            {msg.quiz && (
                              <div className="space-y-2 pt-1">
                                {msg.quiz.options.map((opt, idx) => {
                                  const answered = msg.selectedOption !== null;
                                  const isCorrect = idx === msg.quiz.correct;
                                  const isChosen = idx === msg.selectedOption;
                                  const letter = ["A", "B", "C", "D"][idx] || idx + 1;
                                  let cls = "bg-white/[0.03] hover:bg-white/[0.08] hover:border-indigo-400/50 border-white/10 text-slate-200";
                                  if (answered) {
                                    if (isCorrect) cls = "border-emerald-400/60 bg-emerald-500/15 text-emerald-200";
                                    else if (isChosen) cls = "border-rose-500/60 bg-rose-500/15 text-rose-200";
                                  }
                                  return (
                                    <button
                                      key={idx}
                                      type="button"
                                      disabled={answered}
                                      onClick={() => handleAnswerQuiz(msg.id, idx)}
                                      className={`w-full text-left px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm transition flex items-center gap-3 min-h-[44px] ${cls}`}
                                    >
                                      <span className="w-6 h-6 rounded-lg bg-white/10 font-mono font-bold text-xs flex items-center justify-center shrink-0 text-indigo-300">
                                        {letter}
                                      </span>
                                      <span>{opt}</span>
                                    </button>
                                  );
                                })}
                                {msg.selectedOption !== null && (
                                  <div
                                    className={`text-xs sm:text-sm p-3.5 rounded-xl border ${
                                      msg.selectedOption === msg.quiz.correct
                                        ? "border-emerald-400/40 bg-emerald-500/10 text-emerald-200"
                                        : "border-rose-400/40 bg-rose-500/10 text-rose-200"
                                    }`}
                                  >
                                    <strong>
                                      {msg.selectedOption === msg.quiz.correct ? "Correct! +25 XP — " : "Not quite — "}
                                    </strong>
                                    {msg.quiz.explanation}
                                  </div>
                                )}
                              </div>
                            )}

                            {msg.followUps && msg.followUps.length > 0 && (
                              <div className="flex flex-wrap gap-1.5 pt-1">
                                {msg.followUps.map((label) => (
                                  <button
                                    key={label}
                                    type="button"
                                    onClick={() => handleUserMessage(label)}
                                    className="px-3 py-1.5 rounded-full bg-white/[0.04] hover:bg-indigo-600/30 border border-white/10 hover:border-indigo-400/50 text-xs font-medium text-slate-200 hover:text-white transition"
                                  >
                                    {label}
                                  </button>
                                ))}
                              </div>
                            )}
                          </div>
                        </>
                      )}
                    </div>
                  ))}

                  {isTyping && (
                    <div className="flex justify-start items-center gap-3">
                      <div className="hidden sm:flex w-8 h-8 rounded-xl bg-indigo-500/15 border border-indigo-400/30 items-center justify-center shrink-0">
                        <Sparkles className="w-4 h-4 text-indigo-300 animate-pulse" />
                      </div>
                      <div className="glass-card rounded-2xl px-4 py-3 flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-indigo-400 animate-bounce" />
                        <span className="w-2 h-2 rounded-full bg-indigo-400 animate-bounce" style={{ animationDelay: "0.15s" }} />
                        <span className="w-2 h-2 rounded-full bg-indigo-400 animate-bounce" style={{ animationDelay: "0.3s" }} />
                      </div>
                    </div>
                  )}
                  <div ref={chatEndRef} />
                </div>
              </div>

              {/* Floating Modern Composer */}
              <div className="px-3 sm:px-6 pb-3 sm:pb-5 pt-2 shrink-0 bg-gradient-to-t from-[#09090f] via-[#09090f]/95 to-transparent">
                <div className="max-w-3xl mx-auto space-y-2">
                  <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
                    {QUICK_PROMPTS.map((prompt) => (
                      <button
                        key={prompt}
                        type="button"
                        onClick={() => handleUserMessage(prompt)}
                        className="px-3 py-1 rounded-full bg-white/[0.04] hover:bg-indigo-600/25 border border-white/10 hover:border-indigo-400/40 text-[11px] font-medium text-slate-300 hover:text-white whitespace-nowrap transition shrink-0"
                      >
                        {prompt}
                      </button>
                    ))}
                  </div>
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      handleUserMessage(chatInput);
                      setChatInput("");
                    }}
                    className="flex items-end gap-2 bg-[#131520] border border-white/15 focus-within:border-indigo-400/60 focus-within:ring-2 focus-within:ring-indigo-500/20 rounded-2xl p-2 shadow-xl transition"
                  >
                    <textarea
                      rows={1}
                      value={chatInput}
                      onChange={(e) => setChatInput(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" && !e.shiftKey) {
                          e.preventDefault();
                          handleUserMessage(chatInput);
                          setChatInput("");
                        }
                      }}
                      placeholder="Ask CSensei anything about CS, or type 'quiz me'..."
                      className="flex-1 bg-transparent px-2.5 py-2 text-sm text-slate-100 placeholder-slate-500 focus:outline-none resize-none max-h-28 leading-relaxed"
                    />
                    <button
                      type="submit"
                      className="h-10 px-4 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white font-semibold text-xs sm:text-sm flex items-center gap-1.5 shadow-md shadow-indigo-600/25 transition shrink-0"
                    >
                      <span className="hidden sm:inline">Send</span>
                      <Send className="w-4 h-4" />
                    </button>
                  </form>
                </div>
              </div>
            </section>
          ) : (
            /* CS ARENA VIEW */
            <section className="flex-1 flex flex-col h-full overflow-y-auto p-3 sm:p-6">
              <div className="max-w-5xl mx-auto w-full space-y-5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-4">
                  <div>
                    <h2 className="text-base sm:text-lg font-bold text-white flex items-center gap-2">
                      <GraduationCap className="w-5 h-5 text-sky-400" />
                      CS Training Arena
                    </h2>
                    <p className="text-xs text-slate-400 mt-0.5">
                      Interactive sandboxes for algorithms, trees, Big-O, binary, and memory structures.
                    </p>
                  </div>
                  <div className="flex items-center gap-1 bg-black/40 p-1 rounded-xl border border-white/10 overflow-x-auto">
                    {[
                      ["sorting", "Sorting"],
                      ["bst", "BST Tree"],
                      ["bigo", "Big-O"],
                      ["binary", "8-Bit"],
                      ["stackqueue", "Stack / Queue"]
                    ].map(([id, label]) => (
                      <button
                        key={id}
                        type="button"
                        onClick={() => setActiveLab(id)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition ${
                          activeLab === id
                            ? "bg-sky-600 text-white shadow-sm"
                            : "text-slate-400 hover:text-white"
                        }`}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Sorting Visualizer */}
                {activeLab === "sorting" && (
                  <div className="glass-card rounded-2xl p-4 sm:p-6 space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex flex-wrap items-center gap-2">
                        <select
                          value={sortAlgo}
                          onChange={(e) => setSortAlgo(e.target.value)}
                          disabled={sortingRunning}
                          className="bg-black/40 border border-white/15 rounded-xl px-3 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-sky-400"
                        >
                          <option value="bubble">Bubble Sort — O(n²)</option>
                          <option value="selection">Selection Sort — O(n²)</option>
                          <option value="insertion">Insertion Sort — O(n²)</option>
                          <option value="quick">Quick Sort — O(n log n)</option>
                        </select>
                        <div className="flex items-center gap-2 bg-black/40 border border-white/10 rounded-xl px-3 py-1.5 text-xs">
                          <span className="text-slate-400">Size:</span>
                          <input
                            type="range"
                            min={10}
                            max={40}
                            value={sortSize}
                            disabled={sortingRunning}
                            onChange={(e) => {
                              const sz = parseInt(e.target.value, 10);
                              setSortSize(sz);
                              shuffleSortArray(sz);
                            }}
                            className="w-16 sm:w-20 accent-sky-400"
                          />
                          <span className="text-sky-300 font-mono w-5">{sortSize}</span>
                        </div>
                        <div className="flex items-center gap-2 bg-black/40 border border-white/10 rounded-xl px-3 py-1.5 text-xs">
                          <span className="text-slate-400">Speed:</span>
                          <input
                            type="range"
                            min={10}
                            max={200}
                            value={sortSpeed}
                            onChange={(e) => setSortSpeed(parseInt(e.target.value, 10))}
                            className="w-16 sm:w-20 accent-sky-400"
                          />
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          disabled={sortingRunning}
                          onClick={() => shuffleSortArray(sortSize)}
                          className="px-3.5 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 disabled:opacity-50 text-xs font-semibold text-slate-200 transition"
                        >
                          Shuffle
                        </button>
                        <button
                          type="button"
                          disabled={sortingRunning}
                          onClick={runSort}
                          className="px-4 py-1.5 rounded-xl bg-sky-600 hover:bg-sky-500 disabled:opacity-50 text-xs font-semibold text-white shadow-md shadow-sky-600/25 transition"
                        >
                          Run Sort
                        </button>
                      </div>
                    </div>

                    <div className="h-56 sm:h-64 bg-[#06070c] border border-white/10 rounded-xl p-3 flex items-end justify-center gap-1">
                      {sortArray.map((val, idx) => {
                        let color = "bg-indigo-500";
                        if (sortedIndices.includes(idx)) color = "bg-emerald-400";
                        else if (comparingIndices.includes(idx)) color = "bg-amber-400";
                        return <div key={idx} className={`flex-1 rounded-t-sm transition-all duration-75 ${color}`} style={{ height: `${val}%` }} />;
                      })}
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400">
                      <div className="flex items-center gap-3">
                        <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-sm bg-indigo-500 inline-block" /> Unsorted</span>
                        <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-sm bg-amber-400 inline-block" /> Comparing</span>
                        <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-sm bg-emerald-400 inline-block" /> Sorted</span>
                      </div>
                      <div className="text-sky-300 font-mono font-semibold">CMP: {sortStats.comparisons} | SWP: {sortStats.swaps}</div>
                    </div>
                  </div>
                )}

                {/* BST Visualizer */}
                {activeLab === "bst" && (
                  <div className="glass-card rounded-2xl p-4 sm:p-6 space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <input
                          type="number"
                          min={1}
                          max={99}
                          value={bstInput}
                          onChange={(e) => setBstInput(e.target.value)}
                          placeholder="1-99"
                          className="w-20 sm:w-24 bg-black/40 border border-white/15 rounded-xl px-3 py-1.5 text-xs text-slate-100 focus:outline-none focus:border-sky-400"
                        />
                        <button
                          type="button"
                          onClick={handleBstInsert}
                          className="px-3.5 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-xs font-semibold text-white transition"
                        >
                          Insert
                        </button>
                        <button
                          type="button"
                          onClick={handleBstSearch}
                          className="px-3.5 py-1.5 rounded-xl bg-sky-600 hover:bg-sky-500 text-xs font-semibold text-white transition"
                        >
                          Search
                        </button>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            setBstRoot(buildSampleBST());
                            setBstHighlights([]);
                            setBstFound(null);
                            setBstStatus("Loaded balanced sample BST.");
                          }}
                          className="px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-xs font-semibold text-slate-200 transition"
                        >
                          Sample
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setBstRoot(null);
                            setBstHighlights([]);
                            setBstFound(null);
                            setBstStatus("Tree cleared.");
                          }}
                          className="px-3 py-1.5 rounded-xl bg-white/5 hover:bg-rose-500/20 border border-white/15 text-xs font-semibold text-slate-200 transition"
                        >
                          Clear
                        </button>
                      </div>
                    </div>

                    <div className="bg-[#06070c] border border-white/10 rounded-xl p-2 overflow-x-auto">
                      <svg viewBox="0 0 700 300" className="w-full h-64 sm:h-72 min-w-[460px]">
                        {bstLayout.edges.map((e, i) => (
                          <line key={i} x1={e.x1} y1={e.y1} x2={e.x2} y2={e.y2} stroke="#475569" strokeWidth="2.5" />
                        ))}
                        {bstLayout.nodes.map((n) => {
                          let fill = "#1e293b";
                          let stroke = "#818cf8";
                          if (bstFound === n.val) {
                            fill = "#059669";
                            stroke = "#34d399";
                          } else if (bstHighlights.includes(n.val)) {
                            fill = "#b45309";
                            stroke = "#fbbf24";
                          }
                          return (
                            <g key={n.val}>
                              <circle cx={n.x} cy={n.y} r={18} fill={fill} stroke={stroke} strokeWidth={2.5} />
                              <text x={n.x} y={n.y + 4} textAnchor="middle" fill="#f8fafc" fontSize="12" fontWeight="bold">
                                {n.val}
                              </text>
                            </g>
                          );
                        })}
                      </svg>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="text-slate-300">{bstStatus}</span>
                      <span className="text-sky-300 font-mono font-semibold">In-Order: [{bstLayout.inorder.join(", ")}]</span>
                    </div>
                  </div>
                )}

                {/* Big-O Curves */}
                {activeLab === "bigo" && (
                  <div className="glass-card rounded-2xl p-4 sm:p-6 space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <h3 className="text-sm font-bold text-white">Asymptotic Growth Comparison</h3>
                        <p className="text-xs text-slate-400">Adjust input size <span className="text-sky-300">n</span> to compare operation counts.</p>
                      </div>
                      <div className="flex items-center gap-2 bg-black/40 border border-white/10 rounded-xl px-3 py-1.5 text-xs">
                        <span className="text-slate-400">Max n:</span>
                        <input type="range" min={10} max={100} value={bigoMaxN} onChange={(e) => setBigoMaxN(parseInt(e.target.value, 10))} className="w-24 sm:w-28 accent-indigo-400" />
                        <span className="text-indigo-300 font-mono w-7">{bigoMaxN}</span>
                      </div>
                    </div>

                    <div className="relative h-64 sm:h-72 bg-[#06070c] border border-white/10 rounded-xl p-2">
                      <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={bigoData}>
                          <CartesianGrid strokeDasharray="3 3" stroke="rgba(51,65,85,0.5)" />
                          <XAxis dataKey="n" stroke="#64748b" tick={{ fill: "#94a3b8", fontSize: 11 }} />
                          <YAxis stroke="#64748b" tick={{ fill: "#94a3b8", fontSize: 11 }} />
                          <Tooltip contentStyle={{ backgroundColor: "#0f172a", borderColor: "#475569", borderRadius: "10px", fontSize: "12px" }} />
                          <Legend wrapperStyle={{ fontSize: "11px" }} />
                          <Line type="monotone" dataKey="O(1)" stroke="#34d399" strokeWidth={2} dot={false} />
                          <Line type="monotone" dataKey="O(log n)" stroke="#22d3ee" strokeWidth={2} dot={false} />
                          <Line type="monotone" dataKey="O(n)" stroke="#818cf8" strokeWidth={2} dot={false} />
                          <Line type="monotone" dataKey="O(n log n)" stroke="#fbbf24" strokeWidth={2} dot={false} />
                          <Line type="monotone" dataKey="O(n²)" stroke="#fb7185" strokeWidth={2} dot={false} />
                        </LineChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                )}

                {/* 8-Bit Binary Sandbox */}
                {activeLab === "binary" && (
                  <div className="glass-card rounded-2xl p-4 sm:p-6 space-y-5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <h3 className="text-sm font-bold text-white">Interactive 8-Bit Register</h3>
                        <p className="text-xs text-slate-400">Tap any bit to flip 0 ↔ 1.</p>
                      </div>
                      <button type="button" onClick={() => setBits([0, 0, 0, 0, 0, 0, 0, 0])} className="px-3.5 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-xs font-semibold text-slate-200 transition">
                        Reset 0x00
                      </button>
                    </div>

                    <div className="grid grid-cols-4 sm:grid-cols-8 gap-2">
                      {bits.map((b, idx) => {
                        const weight = Math.pow(2, 7 - idx);
                        return (
                          <button
                            key={idx}
                            type="button"
                            onClick={() => setBits((prev) => prev.map((v, i) => (i === idx ? (v ? 0 : 1) : v)))}
                            className={`p-3 rounded-xl border flex flex-col items-center gap-1 transition ${
                              b
                                ? "bg-sky-500/15 border-sky-400/60 text-sky-200 shadow-lg shadow-sky-900/30"
                                : "bg-black/40 border-white/10 text-slate-500 hover:border-white/25"
                            }`}
                          >
                            <span className="text-[10px] font-mono">2^{7 - idx} ({weight})</span>
                            <span className="text-xl sm:text-2xl font-mono font-bold">{b}</span>
                          </button>
                        );
                      })}
                    </div>

                    <div className="grid grid-cols-3 gap-2.5 sm:gap-3 text-center">
                      <div className="bg-black/40 border border-white/10 rounded-xl p-3">
                        <div className="text-[10px] text-slate-400 uppercase tracking-wider">Decimal</div>
                        <div className="text-lg sm:text-xl font-mono font-bold text-emerald-400 mt-0.5">{decimalVal}</div>
                      </div>
                      <div className="bg-black/40 border border-white/10 rounded-xl p-3">
                        <div className="text-[10px] text-slate-400 uppercase tracking-wider">Hex</div>
                        <div className="text-lg sm:text-xl font-mono font-bold text-sky-300 mt-0.5">0x{decimalVal.toString(16).toUpperCase().padStart(2, "0")}</div>
                      </div>
                      <div className="bg-black/40 border border-white/10 rounded-xl p-3">
                        <div className="text-[10px] text-slate-400 uppercase tracking-wider">ASCII</div>
                        <div className="text-lg sm:text-xl font-mono font-bold text-amber-300 mt-0.5">
                          {decimalVal >= 32 && decimalVal <= 126 ? `'${String.fromCharCode(decimalVal)}'` : "CTRL"}
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Stack & Queue Sandbox */}
                {activeLab === "stackqueue" && (
                  <div className="glass-card rounded-2xl p-4 sm:p-6 space-y-5">
                    <div className="flex flex-wrap items-center gap-2">
                      <input
                        type="text"
                        value={dsInput}
                        onChange={(e) => setDsInput(e.target.value)}
                        placeholder="Item label (e.g. fn())"
                        className="flex-1 min-w-[160px] bg-black/40 border border-white/15 rounded-xl px-3 py-1.5 text-xs text-slate-100 focus:outline-none focus:border-sky-400"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          const v = dsInput.trim() || `Frame-${stackItems.length + 1}`;
                          setStackItems((p) => [...p, v]);
                          setQueueItems((p) => [...p, v]);
                          setDsInput("");
                        }}
                        className="px-3.5 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-xs font-semibold text-white transition"
                      >
                        Push / Enqueue
                      </button>
                      <button
                        type="button"
                        onClick={() => setStackItems((p) => p.slice(0, -1))}
                        className="px-3.5 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-xs font-semibold text-amber-300 transition"
                      >
                        Pop
                      </button>
                      <button
                        type="button"
                        onClick={() => setQueueItems((p) => p.slice(1))}
                        className="px-3.5 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-xs font-semibold text-sky-300 transition"
                      >
                        Dequeue
                      </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="bg-[#06070c] border border-white/10 rounded-xl p-4">
                        <div className="text-xs font-bold text-indigo-300 mb-3">Stack (LIFO)</div>
                        <div className="flex flex-col-reverse gap-2 min-h-[120px]">
                          {stackItems.length === 0 ? (
                            <span className="text-xs text-slate-500">Empty stack</span>
                          ) : (
                            stackItems.map((item, i) => (
                              <div key={i} className={`px-3 py-2 rounded-lg border text-xs font-mono flex justify-between ${i === stackItems.length - 1 ? "bg-indigo-600/25 border-indigo-400/60 text-white" : "bg-white/[0.03] border-white/10 text-slate-300"}`}>
                                <span>{item}</span>
                                {i === stackItems.length - 1 && <span className="text-[10px] text-amber-300">TOP</span>}
                              </div>
                            ))
                          )}
                        </div>
                      </div>

                      <div className="bg-[#06070c] border border-white/10 rounded-xl p-4">
                        <div className="text-xs font-bold text-sky-300 mb-3">Queue (FIFO)</div>
                        <div className="flex flex-wrap items-center gap-2 min-h-[120px] content-start">
                          {queueItems.length === 0 ? (
                            <span className="text-xs text-slate-500">Empty queue</span>
                          ) : (
                            queueItems.map((item, i) => (
                              <div key={i} className={`px-3 py-2 rounded-lg border text-xs font-mono ${i === 0 ? "bg-emerald-500/20 border-emerald-400/50 text-emerald-200" : "bg-white/[0.03] border-white/10 text-slate-300"}`}>
                                {item} {i === 0 ? "← Next" : ""}
                              </div>
                            ))
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </section>
          )}
        </main>
      </div>

      {cloudModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-md glass-card rounded-2xl p-5 sm:p-6 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-indigo-500/20 border border-indigo-400/30 flex items-center justify-center">
                  <Cloud className="w-4 h-4 text-indigo-300" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-white">Cross-Device Cloud Save</h3>
                  <p className="text-[11px] text-slate-400">Use the same username &amp; PIN on PC and phone.</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setCloudModalOpen(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {cloudUser ? (
              <div className="space-y-3">
                <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-400/30 flex items-center justify-between">
                  <div>
                    <div className="text-xs font-bold text-emerald-300">Signed in as @{cloudUser.username}</div>
                    <div className="text-[11px] text-slate-300 mt-0.5">
                      {xp} XP • {completedTopics.length}/{totalTopics} Quests • {messages.length} Chats{lastSyncedAt ? ` • ${lastSyncedAt}` : ""}
                    </div>
                  </div>
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                </div>
                <button
                  type="button"
                  onClick={handlePullCloudNow}
                  disabled={authLoading}
                  className="w-full py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-xs font-semibold text-sky-300 flex items-center justify-center gap-1.5 transition"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${authLoading ? "animate-spin" : ""}`} />
                  {authLoading ? "Pulling..." : "Pull Latest Chats & Progress"}
                </button>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleCloudSignOut}
                    className="flex-1 py-2 rounded-xl bg-white/5 hover:bg-rose-500/15 border border-white/10 hover:border-rose-400/40 text-xs font-semibold text-slate-200 hover:text-rose-200 flex items-center justify-center gap-1.5 transition"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    Sign Out
                  </button>
                  <button
                    type="button"
                    onClick={() => setCloudModalOpen(false)}
                    className="flex-1 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-xs font-semibold text-white transition"
                  >
                    Done
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleCloudAuth} className="space-y-3">
                <div>
                  <label className="block text-[11px] font-semibold text-slate-300 mb-1">Username</label>
                  <div className="relative">
                    <User className="w-3.5 h-3.5 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={authUsername}
                      onChange={(e) => setAuthUsername(e.target.value)}
                      placeholder="e.g. alex"
                      className="w-full bg-black/40 border border-white/15 rounded-xl pl-8 pr-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-400"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-300 mb-1">4+ Digit PIN</label>
                  <div className="relative">
                    <Lock className="w-3.5 h-3.5 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="password"
                      value={authPin}
                      onChange={(e) => setAuthPin(e.target.value)}
                      placeholder="e.g. 1234"
                      className="w-full bg-black/40 border border-white/15 rounded-xl pl-8 pr-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-400"
                    />
                  </div>
                </div>
                {authError && (
                  <div className="text-xs text-rose-300 bg-rose-500/10 border border-rose-400/30 rounded-xl px-3 py-2">
                    {authError}
                  </div>
                )}
                <button
                  type="submit"
                  disabled={authLoading}
                  className="w-full py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 disabled:opacity-50 text-xs font-semibold text-white transition"
                >
                  {authLoading ? "Syncing..." : "Sign In / Create Cloud Save"}
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      {toast && (
        <div className="fixed bottom-5 right-5 z-50 bg-[#131520] border border-indigo-400/40 text-slate-100 text-xs font-medium px-4 py-2.5 rounded-xl shadow-2xl">
          {toast}
        </div>
      )}
    </div>
  );
}