# Text Formatting Guide

You can now use markdown-like syntax to format your lecture content in `src/data/lectures.js`!

## Available Formatting Options

### Headings

Use `#` for different heading levels:

```
# Main Heading (H1)
## Subheading (H2)
### Sub-subheading (H3)
```

**Example:**
```
# What Are Professional Skills?
## The Importance of Professional Skills
### Key Takeaways
```

### Text Formatting

- **Bold text**: Use `**text**` or `**bold**`
- *Italic text*: Use `*text*` or `*italic*`
- <u>Underline text</u>: Use `__text__` or `__underline__`

**Example:**
```
This is **bold text** and this is *italic text* and this is __underlined text__.
You can also combine them: **bold and *italic* together**.
```

### Bullet Lists

Use `- ` or `* ` at the start of a line to create bullet points:

**Example:**
```
- First bullet point
- Second bullet point
- Third bullet point
```

You can also use formatting inside bullets:
```
- **Important point**: This is bold
- *Note*: This is italic
- __Warning__: This is underlined
- Regular bullet with **bold** and *italic* text
```

### Usage in lectures.js

Here's how to format your content:

```javascript
content: `
# Main Topic Title

This is a regular paragraph with **bold text** and *italic text*.

## Subsection Title

Here's another paragraph with __underlined text__.

### Details

You can use bullet lists:
- **Important point**: This is bold
- *Note*: This is italic
- __Warning__: This is underlined
- Regular bullet point
`,
```

### Complete Example

```javascript
content: `
# Introduction to Professional Skills

We began by defining **professional skills** (also known as *soft skills* or employability skills).

## Key Concepts

### Values
These are our __core principles__, like honesty, integrity, and responsibility.

### Beliefs
These are our personal convictions, such as having a **growth mindset** or *self-efficacy*.
`,
```

## Notes

- Headings must be at the start of a line
- Use empty lines to separate paragraphs
- You can combine formatting: `**bold and *italic* together**`
- Formatting works in both `content` and `notes[].content` fields
- Bullet lists are created with `- ` or `* ` at the start of a line
- Consecutive bullet points are automatically grouped into a list

## Tips

1. Use `#` for main section titles
2. Use `##` for subsections
3. Use `###` for sub-subsections
4. Use `**bold**` to emphasize important terms
5. Use `*italic*` for notes or emphasis
6. Use `__underline__` for warnings or special notes
7. Use `- ` or `* ` for bullet lists
8. You can format text inside bullet points: `- **Bold bullet** point`

Happy formatting! 🎨

