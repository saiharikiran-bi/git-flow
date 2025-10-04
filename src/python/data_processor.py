"""
Sample Data Processing Module
Demonstrates file I/O, data manipulation, and error handling in Python.
"""

import json
import csv
from pathlib import Path
from typing import Dict, List, Any, Optional
from dataclasses import dataclass


@dataclass
class Person:
    """Data class representing a person."""
    name: str
    age: int
    email: str
    city: str


class DataProcessor:
    """A class for processing various data formats."""
    
    def __init__(self, data_dir: str = "data"):
        self.data_dir = Path(data_dir)
        self.data_dir.mkdir(exist_ok=True)
    
    def save_json(self, data: List[Dict[str, Any]], filename: str) -> None:
        """Save data to a JSON file."""
        filepath = self.data_dir / f"{filename}.json"
        with open(filepath, 'w', encoding='utf-8') as f:
            json.dump(data, f, indent=2, ensure_ascii=False)
        print(f"Data saved to {filepath}")
    
    def load_json(self, filename: str) -> List[Dict[str, Any]]:
        """Load data from a JSON file."""
        filepath = self.data_dir / f"{filename}.json"
        try:
            with open(filepath, 'r', encoding='utf-8') as f:
                return json.load(f)
        except FileNotFoundError:
            print(f"File {filepath} not found")
            return []
    
    def save_csv(self, data: List[Dict[str, Any]], filename: str) -> None:
        """Save data to a CSV file."""
        filepath = self.data_dir / f"{filename}.csv"
        if not data:
            print("No data to save")
            return
        
        with open(filepath, 'w', newline='', encoding='utf-8') as f:
            writer = csv.DictWriter(f, fieldnames=data[0].keys())
            writer.writeheader()
            writer.writerows(data)
        print(f"Data saved to {filepath}")
    
    def load_csv(self, filename: str) -> List[Dict[str, Any]]:
        """Load data from a CSV file."""
        filepath = self.data_dir / f"{filename}.csv"
        try:
            with open(filepath, 'r', encoding='utf-8') as f:
                reader = csv.DictReader(f)
                return list(reader)
        except FileNotFoundError:
            print(f"File {filepath} not found")
            return []
    
    def filter_by_age(self, people: List[Person], min_age: int) -> List[Person]:
        """Filter people by minimum age."""
        return [person for person in people if person.age >= min_age]
    
    def group_by_city(self, people: List[Person]) -> Dict[str, List[Person]]:
        """Group people by city."""
        groups = {}
        for person in people:
            if person.city not in groups:
                groups[person.city] = []
            groups[person.city].append(person)
        return groups


def create_sample_data() -> List[Person]:
    """Create sample person data."""
    return [
        Person("Alice Johnson", 28, "alice@example.com", "New York"),
        Person("Bob Smith", 35, "bob@example.com", "Los Angeles"),
        Person("Carol Davis", 22, "carol@example.com", "Chicago"),
        Person("David Wilson", 41, "david@example.com", "New York"),
        Person("Eve Brown", 29, "eve@example.com", "Los Angeles"),
    ]


def main():
    """Demo function showing data processing capabilities."""
    processor = DataProcessor()
    
    # Create sample data
    people = create_sample_data()
    
    # Convert to dictionaries for JSON/CSV
    people_data = [
        {
            "name": person.name,
            "age": person.age,
            "email": person.email,
            "city": person.city
        }
        for person in people
    ]
    
    print("Data Processing Demo")
    print("=" * 25)
    
    # Save and load JSON
    processor.save_json(people_data, "people")
    loaded_json = processor.load_json("people")
    print(f"Loaded {len(loaded_json)} records from JSON")
    
    # Save and load CSV
    processor.save_csv(people_data, "people")
    loaded_csv = processor.load_csv("people")
    print(f"Loaded {len(loaded_csv)} records from CSV")
    
    # Filter and group data
    adults = processor.filter_by_age(people, 30)
    print(f"Adults (30+): {len(adults)}")
    
    city_groups = processor.group_by_city(people)
    print("People by city:")
    for city, residents in city_groups.items():
        print(f"  {city}: {len(residents)} people")


if __name__ == "__main__":
    main()

