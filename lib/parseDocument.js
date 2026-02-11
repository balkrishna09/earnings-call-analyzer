import pdf from 'pdf-parse-fork';

/**
 * Extract text from PDF or TXT file
 * @param {Buffer} buffer - File buffer
 * @param {string} filename - Original filename
 * @returns {Promise<{text: string, pageCount: number}>}
 */
export async function parseDocument(buffer, filename) {
  const ext = filename.toLowerCase().split('.').pop();

  if (ext === 'pdf') {
    try {
      const data = await pdf(buffer);
      return {
        text: data.text,
        pageCount: data.numpages,
      };
    } catch (error) {
      throw new Error(`Failed to parse PDF: ${error.message}`);
    }
  } else if (ext === 'txt') {
    return {
      text: buffer.toString('utf-8'),
      pageCount: 1,
    };
  } else {
    throw new Error(`Unsupported file type: ${ext}. Please upload PDF or TXT files.`);
  }
}
