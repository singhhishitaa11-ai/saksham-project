
from difflib import SequenceMatcher


# Fictional records for project demonstration
found_records = [
    {
        "id": "FD101",
        "age": 19,
        "gender": "Male",
        "location": "Raigarh",
        "description": "Black shirt, blue jeans, short hair"
    },
    {
        "id": "FD102",
        "age": 21,
        "gender": "Female",
        "location": "Bilaspur",
        "description": "Red dress, long hair, glasses"
    },
    {
        "id": "FD103",
        "age": 18,
        "gender": "Male",
        "location": "Raigarh",
        "description": "White shirt, black trousers"
    }
]


def find_matches(person):
    results = []

    for record in found_records:
        score = 0
        reasons = []

        age_difference = abs(
            int(person["age"]) - record["age"]
        )

        if age_difference == 0:
            score += 30
            reasons.append("Exact age match")
        elif age_difference <= 2:
            score += 20
            reasons.append("Similar age")

        if person["gender"].lower() == record["gender"].lower():
            score += 20
            reasons.append("Gender matches")

        if person["location"].lower() == record["location"].lower():
            score += 25
            reasons.append("Same location")

        description_score = SequenceMatcher(
            None,
            person["description"].lower(),
            record["description"].lower()
        ).ratio()

        score += round(description_score * 25)

        if description_score > 0.3:
            reasons.append("Description similarity")

        results.append({
            "id": record["id"],
            "age": record["age"],
            "gender": record["gender"],
            "location": record["location"],
            "score": min(score, 100),
            "reasons": reasons,
            "review_required": True
        })

    return sorted(
        results,
        key=lambda item: item["score"],
        reverse=True
    )
