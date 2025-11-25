import React from 'react';
import './FormattedText.css';

const FormattedText = ({ text }) => {
  // Split text into lines
  const lines = text.split('\n');
  const elements = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];
    const trimmedLine = line.trim();

    // Skip empty lines
    if (trimmedLine === '') {
      elements.push(<br key={`br-${i}`} />);
      i++;
      continue;
    }

    // Check for headings
    if (trimmedLine.startsWith('### ')) {
      const content = trimmedLine.substring(4);
      elements.push(
        <h3 key={`h3-${i}`} className="formatted-h3">
          {formatInline(content)}
        </h3>
      );
      i++;
    } else if (trimmedLine.startsWith('## ')) {
      const content = trimmedLine.substring(3);
      elements.push(
        <h2 key={`h2-${i}`} className="formatted-h2">
          {formatInline(content)}
        </h2>
      );
      i++;
    } else if (trimmedLine.startsWith('# ')) {
      const content = trimmedLine.substring(2);
      elements.push(
        <h1 key={`h1-${i}`} className="formatted-h1">
          {formatInline(content)}
        </h1>
      );
      i++;
    } else if (trimmedLine.startsWith('- ') || trimmedLine.startsWith('* ')) {
      // Handle bullet lists
      const listItems = [];
      let listKey = i;
      
      // Collect consecutive bullet points
      while (i < lines.length) {
        const currentLine = lines[i].trim();
        if (currentLine.startsWith('- ') || currentLine.startsWith('* ')) {
          // Remove the bullet marker and get the content
          const content = currentLine.substring(2);
          listItems.push(
            <li key={`li-${i}`} className="formatted-list-item">
              {formatInline(content)}
            </li>
          );
          i++;
        } else if (currentLine === '') {
          // Empty line might end the list, but check next line
          if (i + 1 < lines.length) {
            const nextLine = lines[i + 1].trim();
            if (nextLine.startsWith('- ') || nextLine.startsWith('* ')) {
              // Next line is also a bullet, continue the list
              i++;
              continue;
            }
          }
          break;
        } else {
          // Non-bullet line, end the list
          break;
        }
      }
      
      if (listItems.length > 0) {
        elements.push(
          <ul key={`ul-${listKey}`} className="formatted-list">
            {listItems}
          </ul>
        );
      }
    } else {
      // Regular paragraph with inline formatting
      elements.push(
        <p key={`p-${i}`} className="formatted-paragraph">
          {formatInline(line)}
        </p>
      );
      i++;
    }
  }

  return <div className="formatted-text">{elements}</div>;
};

// Format inline text (bold, italic, underline)
const formatInline = (text) => {
  if (!text || typeof text !== 'string') return text;
  
  const parts = [];
  let currentIndex = 0;
  let key = 0;

  // Pattern to match: **bold**, *italic*, __underline__
  // Order matters: bold first (double asterisk), then underline (double underscore), then italic (single asterisk)
  // We'll process bold and underline first, then italic on the remaining text
  const patterns = [
    { regex: /\*\*(.*?)\*\*/g, tag: 'strong' },
    { regex: /__(.*?)__/g, tag: 'u' },
  ];
  
  // For italic, we need to match single asterisks that aren't part of double asterisks
  // We'll handle this separately after processing bold

  // Find all matches for bold and underline
  const matches = [];
  patterns.forEach(({ regex, tag }) => {
    let match;
    regex.lastIndex = 0; // Reset regex
    while ((match = regex.exec(text)) !== null) {
      matches.push({
        start: match.index,
        end: match.index + match[0].length,
        content: match[1],
        tag,
      });
    }
  });
  
  // Find italic matches (single asterisk not part of double)
  // We'll use a simpler approach: find all single asterisks and check if they're not part of double
  const italicRegex = /\*([^*\n]+?)\*/g;
  let italicMatch;
  italicRegex.lastIndex = 0;
  while ((italicMatch = italicRegex.exec(text)) !== null) {
    // Check if this is part of a double asterisk (bold)
    const beforeChar = text[italicMatch.index - 1];
    const afterEnd = italicMatch.index + italicMatch[0].length;
    const afterChar = text[afterEnd];
    
    // Skip if it's part of ** (bold)
    if (beforeChar === '*' || afterChar === '*') {
      continue;
    }
    
    // Check if this italic match overlaps with any existing match
    const overlaps = matches.some(m => 
      (italicMatch.index >= m.start && italicMatch.index < m.end) ||
      (afterEnd > m.start && afterEnd <= m.end) ||
      (m.start >= italicMatch.index && m.end <= afterEnd)
    );
    if (!overlaps) {
      matches.push({
        start: italicMatch.index,
        end: afterEnd,
        content: italicMatch[1],
        tag: 'em',
      });
    }
  }

  // Sort matches by start position
  matches.sort((a, b) => a.start - b.start);

  // Remove overlapping matches (keep the first one)
  const filteredMatches = [];
  let lastEnd = 0;
  matches.forEach((match) => {
    if (match.start >= lastEnd) {
      filteredMatches.push(match);
      lastEnd = match.end;
    }
  });

  // Build the formatted text
  filteredMatches.forEach((match) => {
    // Add text before the match
    if (match.start > currentIndex) {
      const beforeText = text.substring(currentIndex, match.start);
      if (beforeText) {
        parts.push(beforeText);
      }
    }

    // Add the formatted content (no recursion to avoid infinite loops)
    const Tag = match.tag;
    parts.push(
      <Tag key={`${match.tag}-${key++}`} className={`formatted-${match.tag}`}>
        {match.content}
      </Tag>
    );

    currentIndex = match.end;
  });

  // Add remaining text
  if (currentIndex < text.length) {
    const remainingText = text.substring(currentIndex);
    if (remainingText) {
      parts.push(remainingText);
    }
  }

  return parts.length > 0 ? parts : text;
};

export default FormattedText;

