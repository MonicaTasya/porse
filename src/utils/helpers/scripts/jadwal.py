import csv
import json
import sys
import os

def csv_to_json(csv_file_path, json_file_path):
    """
    Convert CSV file to JSON format compatible with Strapi
    
    Args:
        csv_file_path: Path to input CSV file
        json_file_path: Path to output JSON file
    """
    data = []
    
    try:
        with open(csv_file_path, 'r', encoding='utf-8') as csv_file:
            csv_reader = csv.reader(csv_file)
            
            # Skip empty rows and find header
            header_found = False
            for row in csv_reader:
                # Check if this row contains the header
                if 'day' in row and 'date' in row and 'month' in row:
                    # Get the indices of each column
                    day_idx = row.index('day')
                    date_idx = row.index('date')
                    month_idx = row.index('month')
                    year_idx = row.index('year')
                    hour_idx = row.index('hour')
                    kontingen_home_idx = row.index('kontingen_home')
                    kontingen_away_idx = row.index('kontingen_away')
                    event_idx = row.index('event')
                    lomba_idx = row.index('lomba')
                    location_idx = row.index('location')
                    score_home_idx = row.index('score_home')
                    score_away_idx = row.index('score_away')
                    juara_1_idx = row.index('juara_1')
                    juara_2_idx = row.index('juara_2')
                    juara_3_idx = row.index('juara_3')
                    header_found = True
                    continue
                
                # Process data rows after header is found
                if header_found and len(row) > max(day_idx, date_idx, month_idx, year_idx, hour_idx):
                    # Check if row has actual data (not empty)
                    if row[day_idx] and row[date_idx] and row[month_idx]:
                        try:
                            # Extract data from row
                            day = row[day_idx].strip()
                            date = row[date_idx].strip()
                            month = row[month_idx].strip()
                            year = row[year_idx].strip()
                            hour = row[hour_idx].strip()
                            kontingen_home = row[kontingen_home_idx].strip()
                            kontingen_away = row[kontingen_away_idx].strip()
                            event = row[event_idx].strip()
                            location = row[location_idx].strip()
                            lomba = row[lomba_idx].strip()
                            score_home = row[score_home_idx].strip() if row[score_home_idx].strip() else None
                            score_away = row[score_away_idx].strip() if row[score_away_idx].strip() else None
                            juara_1 = row[juara_1_idx].strip() if row[juara_1_idx].strip() else None
                            juara_2 = row[juara_2_idx].strip() if row[juara_2_idx].strip() else None
                            juara_3 = row[juara_3_idx].strip() if row[juara_3_idx].strip() else None
                            
                            # Create JSON object sesuai dengan field Strapi
                            match_data = {
                                "day": day,
                                "date": date,
                                "month": month,
                                "year": year,
                                "hour": hour, 
                                "kontingen_home": kontingen_home,
                                "kontingen_away": kontingen_away,
                                "event": event,
                                "lomba": lomba,
                                "location": location,
                                "score_home": int(score_home) if score_home and score_home.isdigit() else None,
                                "score_away": int(score_away) if score_away and score_away.isdigit() else None,
                                "juara_1": juara_1,
                                "juara_2": juara_2,
                                "juara_3": juara_3
                            }
                            
                            data.append(match_data)
                        except (IndexError, ValueError) as e:
                            print(f"Warning: Error processing row: {e}")
                            continue
        
        # Write to JSON file
        with open(json_file_path, 'w', encoding='utf-8') as json_file:
            json.dump(data, json_file, ensure_ascii=False, indent=2)
        
        print(f"✓ Successfully converted {len(data)} records")
        print(f"✓ JSON file saved to: {json_file_path}")
        
        return data
        
    except FileNotFoundError:
        print(f"Error: File '{csv_file_path}' not found")
        sys.exit(1)
    except Exception as e:
        print(f"Error: {e}")
        sys.exit(1)

if __name__ == "__main__":
    script_dir = os.path.dirname(os.path.abspath(__file__))
    
    # UBAH FILE PATH DISINI...
    input_csv = os.path.join(script_dir, "input", "18-nov-2025.csv")
    output_json = os.path.join(script_dir, "output", "18-nov-2025.json")

    # Allow command line arguments
    if len(sys.argv) > 1:
        input_csv = sys.argv[1]
    if len(sys.argv) > 2:
        output_json = sys.argv[2]
    
    print(f"Converting CSV to JSON...")
    print(f"Input: {input_csv}")
    print(f"Output: {output_json}")
    print("-" * 50)
    
    data = csv_to_json(input_csv, output_json)
    
    # Display preview
    if data:
        print("\nPreview of first record:")
        print(json.dumps(data[0], ensure_ascii=False, indent=2))