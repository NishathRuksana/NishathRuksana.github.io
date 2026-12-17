export const GH = 'https://github.com/NishathRuksana';

export const jobs = [
  { d: 'Aug 2026 to present', t: 'Web GIS Developer, Independent Projects & Upskilling', o: 'Self-directed, Calgary', now: true, p: [
    'Building this portfolio to showcase web GIS applications and mapping work',
    'Developing interactive geospatial demos with Leaflet, Turf.js, Mapbox and GeoJSON',
    'Completing Microsoft Azure AI and data science coursework to extend GIS work into AI-assisted analysis'] },
  { d: 'Jun 2025 to Jul 2026', t: 'Freelance GIS & Mapping Specialist', o: 'Self-employed, Calgary', p: [
    'Digitised vector features from satellite imagery and scanned maps',
    'Georeferenced site plans and historical imagery to real-world coordinates',
    'Cleaned attribute tables and geocoded address spreadsheets into spatial datasets',
    'Converted spatial files between Shapefile, GeoJSON, KML and CAD',
    'Designed clear static reference maps for reports and presentations'] },
  { d: 'Oct 2025', t: 'Information Officer', o: 'City of Calgary, Municipal Elections', p: [
    'Managed high-volume voter data with accuracy, compliance and integrity',
    'Answered public inquiries during time-sensitive election operations'] },
  { d: 'Jan 2022 to Aug 2023', t: 'GIS & API Integration Developer', o: 'Tata Consultancy Services, Hyderabad', p: [
    'Developed web GIS applications on PostgreSQL/PostGIS',
    'Built and consumed REST APIs for geospatial data services and automation',
    'Automated spatial workflows in Python, cutting manual effort by 50%',
    'Created interactive Leaflet maps for visualisation and reporting'] },
  { d: 'Apr 2019 to Jan 2022', t: 'GIS Testing Analyst', o: 'Tata Consultancy Services, Hyderabad', p: [
    'Validated geospatial datasets and APIs across 10,000+ records, improving data accuracy by 35%',
    'Tested GIS web services and applications for performance and reliability',
    'Built automated test workflows with Postman and JMeter'] },
  { d: 'Mar 2018 to Mar 2019', t: 'GIS Analyst', o: 'Tata Consultancy Services, Kolkata', p: [
    'Managed spatial datasets and geodatabases for infrastructure planning',
    'Performed routing and buffer analysis to support decision-making',
    'Improved processing efficiency by 25% with optimised spatial workflows'] },
  { d: 'Apr 2016 to Jul 2016', t: 'GIS Intern', o: 'ISRO, Jodhpur', p: [
    'Analysed satellite and elevation data to assess urban growth and land-use change',
    'Generated spatial insights to support research and reporting'] },
];

export const projects = [
  {
    slug: 'calgary-transit-companion', featured: true, t: 'Calgary Transit Companion', w: 'Feb to Apr 2025', icon: 'map',
    d: 'A full-stack GIS application that processes real-time transit and weather data, stores it in PostgreSQL and serves it through APIs and dashboards for route analysis and decision support.',
    s: ['Flask', 'PostgreSQL', 'Leaflet', 'REST APIs', 'Dashboards'], links: [], map: 'transit',
    nums: [['1M+', 'records processed'], ['Real time', 'transit and weather feeds']],
    problem: 'Calgary Transit riders and planners see routes, live vehicle data and weather in separate places. The goal was one application that brings them together so routes can be analysed in context.',
    approach: [
      'Ingested real-time transit and weather records and stored them in PostgreSQL',
      'Built Flask REST APIs to query routes and records',
      'Visualised routes and data on interactive Leaflet maps',
      'Added dashboards for route analysis and decision support'],
    result: 'Processed and visualised more than one million transit and weather records in a single web application.',
    mapNote: 'The live map shows Calgary Transit routes loaded from the City of Calgary open data portal when the page opens.',
  },
  {
    slug: 'calgary-permits-explorer', t: 'Calgary Permits Explorer', w: 'Mar 2025', icon: 'pin',
    d: 'Interactive map of building permits from the Open Calgary API, with date filters, marker clustering, permit detail popups and Mapbox traffic incident layers.',
    s: ['Leaflet', 'Mapbox', 'MarkerCluster', 'GeoJSON'], links: [['View code', `${GH}/Project-3_NishathRuksana`]], map: 'permits',
    problem: 'Calgary publishes every building permit as open data, but a table of thousands of rows is hard to read. A map answers where construction is happening and when.',
    approach: [
      'Pulled permit records as GeoJSON from the Open Calgary API',
      'Added start and end date filters to focus on a time window',
      'Grouped nearby permits with MarkerCluster to keep the map fast and readable',
      'Showed issued date, work class, contractor, community and address in a popup',
      'Added toggleable Mapbox layers for traffic incidents and accident descriptions'],
    result: 'An interactive explorer of live City of Calgary permit data, built for the ENGO 651 course at the University of Calgary.',
    mapNote: 'The live map below loads the most recent building permits straight from the City of Calgary open data portal.',
  },
  {
    slug: 'iot-geoweb-tracker', t: 'IoT Geoweb Tracker', w: 'Mar 2025', icon: 'signal', img: '/iot-tracker.jpg',
    d: 'Turns a smartphone into an IoT sensor. Streams location and temperature as GeoJSON over MQTT and plots colour-coded readings on a live map.',
    s: ['MQTT', 'Leaflet', 'Geolocation API', 'Paho MQTT'], links: [['Open live app', 'https://nishathruksana.github.io/ENGO-651_Project-5/'], ['View code', `${GH}/ENGO-651_Project-5`]],
    problem: 'How can an ordinary phone act as a location-aware sensor and share readings in real time on a web map?',
    approach: [
      'Read the phone’s position with the HTML5 Geolocation API',
      'Published GeoJSON messages over MQTT on WebSockets with the Paho client, with SSL on port 8081',
      'Subscribed to the topic and drew each reading on a Leaflet map',
      'Coloured markers by temperature: blue below 10°C, green from 10 to 30°C, red above 30°C',
      'Added configurable broker settings, start and stop controls and automatic reconnection'],
    result: 'A working real-time geoweb app, tested across devices with MQTTX. The screenshot shows a live reading over northwest Calgary.',
  },
  {
    slug: 'polyline-simplifier', t: 'Polyline Simplifier', w: 'Apr 2025', icon: 'line',
    d: 'Draw a line on a map of Calgary and simplify its geometry in the browser with Turf.js, comparing the original and simplified shapes.',
    s: ['Turf.js', 'Leaflet.draw', 'OpenStreetMap'], links: [['View code', `${GH}/ENGO-651_Project-6`]], map: 'simplify',
    problem: 'Detailed lines carry more vertices than a web map needs, which slows rendering and bloats data. Simplification keeps the shape with far fewer points.',
    approach: [
      'Let users draw a polyline on a Leaflet map centred on Calgary',
      'Ran Turf.js simplify on the drawn geometry in the browser',
      'Showed the simplified line in a contrasting colour over the original',
      'Added a reset to clear the map and draw again'],
    result: 'A client-side demo of geometry generalisation. Try the interactive version on this page: click to add points, then move the tolerance slider.',
    mapNote: 'Click the map to add points. Move the slider to change the simplification tolerance.',
  },
  {
    slug: 'book-search-and-review', t: 'Book Search and Review', w: 'Feb 2025', icon: 'book',
    d: 'Flask web app with user sign-in, search by title, author or ISBN, external API integration and user reviews, in an MVC-style structure.',
    s: ['Flask', 'PostgreSQL', 'REST APIs'], links: [['View code', `${GH}/Book_Review_Web_App`]],
    problem: 'A full-stack exercise: a web app where people can register, search a book catalogue and leave reviews.',
    approach: [
      'Imported the book catalogue from CSV into PostgreSQL',
      'Built registration and sign-in with Flask',
      'Added search by title, author or ISBN and a detail page for each book',
      'Integrated an external API for extra book data',
      'Organised the code in an MVC-like structure with templates'],
    result: 'A complete Flask and PostgreSQL application, the same back-end stack used in her GIS apps.',
  },
];

export const skills = [
  ['map', 'Web GIS and mapping', ['Leaflet.js', 'Mapbox', 'ArcGIS Online', 'Experience Builder', 'Turf.js']],
  ['db', 'Spatial data and backend', ['PostgreSQL / PostGIS', 'SQL', 'GeoJSON', 'REST APIs', 'ETL workflows']],
  ['code', 'Programming', ['Python', 'JavaScript', 'Flask', 'GeoPandas', 'Pandas']],
  ['layers', 'Desktop GIS', ['ArcGIS Pro', 'ArcMap', 'QGIS', 'Spatial analysis', 'Raster processing', 'Georeferencing']],
  ['globe', 'Services and formats', ['WFS / WMS', 'MQTT', 'Shapefile', 'KML', 'CAD', 'MVC (Django)']],
  ['tool', 'Tools', ['Git', 'JIRA', 'Postman', 'JMeter', 'Excel']],
];

export const flow = [
  ['Collect', 'Satellite imagery, scanned maps, address spreadsheets, open data APIs and CAD files.', 'ArcGIS Pro, QGIS, Open Data APIs'],
  ['Clean and georeference', 'Digitise features, fix attributes, geocode addresses and tie images to real coordinates.', 'GeoPandas, ArcGIS Pro, QGIS'],
  ['Store and analyse', 'Load into PostgreSQL/PostGIS, then run buffers, routing and spatial joins in SQL or Python.', 'PostGIS, SQL, Python'],
  ['Serve', 'Publish layers as REST APIs, GeoJSON endpoints and WMS/WFS services.', 'Flask, REST, WMS/WFS'],
  ['Map', 'Interactive web maps and dashboards, plus clean static maps for reports.', 'Leaflet, Mapbox, ArcGIS Online'],
];
