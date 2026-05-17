import type { LocalLesson } from "@/content/python/types"

export const lesson: LocalLesson = {
  id: "python-files",
  slug: "files",
  title: "Working with Files",
  description: "Read and write text files safely with the with statement.",
  difficulty: "ADVANCED",
  estimatedMinutes: 12,
  xpReward: 20,
  blocks: [
    {
      type: "theory",
      content:
        "Python can read and write files using the built-in open() function. You specify a filename and a mode: 'r' for reading, 'w' for writing (overwrites), 'a' for appending, and 'rb'/'wb' for binary data. The with statement is the recommended way to work with files. It automatically closes the file when the block exits — even if an error occurs. This prevents resource leaks. Reading: file.read() returns the entire content as a string. file.readlines() returns a list of lines. Writing: file.write() writes a string; use \\n for new lines.",
    },
    {
      type: "analogy",
      content:
        "Opening a file without with is like checking out a library book and forgetting to return it. The with statement is a library system that automatically reclaims the book when you are done, no matter what happens.",
    },
    {
      type: "code",
      language: "python",
      filename: "main.py",
      code: `# Write to a file
with open('progress.txt', 'w') as f:
    f.write('Maya: Level 4, 350 XP\\n')
    f.write('Alex: Level 6, 580 XP\\n')

# Read from a file
with open('progress.txt', 'r') as f:
    content = f.read()
    print(content)

# Read line by line
with open('progress.txt', 'r') as f:
    for line in f:
        print(line.strip())`,
    },
    {
      type: "explanation",
      lines: [
        { marker: "Line 2:", text: "open('progress.txt', 'w') creates the file (or overwrites it). The as f gives it the alias f." },
        { marker: "Lines 3–4:", text: "f.write() writes strings. \\n adds a newline character." },
        { marker: "Line 7:", text: "open in 'r' mode reads the file. f.read() returns the entire content." },
        { marker: "Lines 12–14:", text: "Iterating over f yields one line at a time. strip() removes trailing whitespace." },
      ],
    },
    {
      type: "mistake",
      content:
        "Using 'w' mode when you want to add to an existing file. 'w' deletes all existing content before writing. Use 'a' (append) mode to add to a file without erasing it.",
    },
    {
      type: "quiz",
      question: "Which mode opens a file for appending without erasing existing content?",
      code: `with open('log.txt', _____) as f:
    f.write('New entry\\n')`,
      options: [
        { id: "A", label: "'r'" },
        { id: "B", label: "'w'" },
        { id: "C", label: "'a'" },
        { id: "D", label: "'x'" },
      ],
      correctId: "C",
      explanation:
        "The 'a' mode opens the file in append mode. New data is added to the end of the existing content. Using 'w' would erase everything already in the file before writing.",
    },
  ],
}
