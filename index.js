import GoogleSheetsClient from './GoogleSheetsClient.js';

const {
  GOOGLE_SPREADSHEET_ID,
} = process.env;

const client = new GoogleSheetsClient({
  spreadsheetId: GOOGLE_SPREADSHEET_ID,
});

client.initialize();

const sheets = await client.getSheetList();

console.log(`Available sheets: ${sheets.map(sheet => sheet.title).join(', ')}`);

sheets.forEach(async (sheet) => {
  const data = await client.getEntireSheetData(sheet.title);
  console.log(`Data from ${sheet.title}:`, data);
});
