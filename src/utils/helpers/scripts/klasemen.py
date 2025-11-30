import csv
import json
import sys
import os
from datetime import datetime

def csv_to_json(csv_file_path, json_file_path):
    """
    Convert CSV file to JSON format compatible with Strapi PsgKlasemen
    
    Args:
        csv_file_path: Path to input CSV file
        json_file_path: Path to output JSON file
    """
    data = []
    
    try:
        with open(csv_file_path, 'r', encoding='utf-8') as csv_file:
            csv_reader = csv.DictReader(csv_file)
            
            for row in csv_reader:
                # Skip empty rows
                if not row.get('kontingen'):
                    continue
                
                try:
                    # Create JSON object sesuai dengan field Strapi PsgKlasemen
                    klasemen_data = {
                        "last_update": datetime.now().isoformat() + 'Z',  # ISO 8601 format with Z
                        "kontingen": row.get('kontingen', '').strip(),
                        "emas": int(row.get('emas', 0)) if row.get('emas', '').strip() else 0,
                        "perak": int(row.get('perak', 0)) if row.get('perak', '').strip() else 0,
                        "perunggu": int(row.get('perunggu', 0)) if row.get('perunggu', '').strip() else 0
                    }
                    
                    data.append(klasemen_data)
                    
                except (ValueError, KeyError) as e:
                    print(f"Warning: Error processing row for kontingen '{row.get('kontingen', 'Unknown')}': {e}")
                    continue
        
        # Sort by total medals (emas > perak > perunggu)
        data.sort(key=lambda x: (x['emas'], x['perak'], x['perunggu']), reverse=True)
        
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
    input_csv = os.path.join(script_dir, "input", "klasemen.csv")
    output_json = os.path.join(script_dir, "output", "klasemen.json")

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
        print("\nPreview of first 3 records:")
        for i, record in enumerate(data[:3], 1):
            print(f"\n{i}. {record['kontingen']}")
            print(f"   🥇 Emas: {record['emas']}")
            print(f"   🥈 Perak: {record['perak']}")
            print(f"   🥉 Perunggu: {record['perunggu']}")
