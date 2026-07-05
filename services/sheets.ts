export const fetchData = async (spreadsheetId: string, apiKey?: string) => {
  if (apiKey) {
    // Use official Google Sheets API if API key is provided
    const fetchSheet = async (range: string) => {
      const res = await fetch(`https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}/values/${range}?key=${apiKey}`);
      if (!res.ok) {
        if (res.status === 403) throw new Error("Permission denied: The Google Sheet must be shared as 'Anyone with the link can view'.");
        throw new Error(`Failed to fetch ${range}`);
      }
      const data = await res.json();
      return data.values || [];
    };

    const clientsData = await fetchSheet("Clients!A2:C");
    const clients = clientsData.map((row: any[]) => ({
      name: row[0] || '',
      category: row[1] || '',
      type: row[2] || ''
    })).filter((c: any) => c.name);

    const testimonialsData = await fetchSheet("Testimonials!A2:E");
    const testimonials = testimonialsData.map((row: any[]) => ({
      id: row[0] || '',
      clientName: row[1] || '',
      role: row[2] || '',
      feedback: row[3] || '',
      location: row[4] || ''
    })).filter((t: any) => t.id);

    return { clients, testimonials };
  }

  // Fallback to Google Visualization API if no API key
  const fetchCsv = async (sheetName: string) => {
    const res = await fetch(`https://docs.google.com/spreadsheets/d/${spreadsheetId}/gviz/tq?tqx=out:csv&sheet=${sheetName}`);
    if (!res.ok) {
      if (res.status === 403 || res.status === 400) {
        throw new Error(`Access Denied: Please ensure the Google Sheet is shared as 'Anyone with the link can view'. Only you will be able to edit it.`);
      }
      throw new Error(`Failed to fetch ${sheetName}`);
    }
    const text = await res.text();
    
    // Simple CSV parser
    const rows = text.split('\n').slice(1).map(row => {
      // Handle quoted values
      const regex = /"([^"]*)"|([^,]+)/g;
      const values: string[] = [];
      let match;
      while ((match = regex.exec(row)) !== null) {
        values.push(match[1] || match[2] || '');
      }
      return values;
    });
    return rows;
  };

  const clientsData = await fetchCsv("Clients");
  const clients = clientsData.map(row => ({
    name: row[0] || '',
    category: row[1] || '',
    type: row[2] || ''
  })).filter(c => c.name); // Filter empty rows

  const testimonialsData = await fetchCsv("Testimonials");
  const testimonials = testimonialsData.map(row => ({
    id: row[0] || '',
    clientName: row[1] || '',
    role: row[2] || '',
    feedback: row[3] || '',
    location: row[4] || ''
  })).filter(t => t.id);

  return { clients, testimonials };
};
