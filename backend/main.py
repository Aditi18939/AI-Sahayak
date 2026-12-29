
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(
    title="AI Sahayak API",
    description="Government Schemes and Scholarship Navigator",
    version="1.0.0"
)

# Frontend and Backend connection
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
    "http://localhost:5173",
    "https://ai-sahayak-kohl.vercel.app"
],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# Home route
@app.get("/")
def home():
    return {
        "message": "Welcome to AI Sahayak Backend!",
        "status": "Backend is running successfully"
    }


# Health check
@app.get("/health")
def health_check():
    return {"status": "healthy"}


# Government schemes data
schemes = [
    {
        "id": 1,
        "name": "National Scholarship Portal",
        "description": "Explore central and state scholarships for students.",
        "link": "https://scholarships.gov.in/",
        "documents": [
            "Aadhaar Card (if required)",
            "Previous Year Marksheet",
            "Bank Account Details",
            "Income Certificate (if required)",
            "Domicile Certificate (if required)"
        ]
    },
    {
        "id": 2,
        "name": "UP Scholarship",
        "description": "Explore Uttar Pradesh scholarship opportunities.",
        "link": "https://scholarship.up.gov.in/",
        "documents": [
            "Aadhaar Card",
            "Previous Year Marksheet",
            "Income Certificate",
            "Domicile Certificate",
            "Bank Account Details",
            "Caste Certificate (if applicable)"
        ]
    },
    {
        "id": 3,
        "name": "PM Vidyalaxmi",
        "description": "Explore education loan support for students.",
        "link": "https://pmvidyalaxmi.co.in/",
        "documents": [
            "Admission Proof",
            "Academic Records",
            "Identity Proof",
            "Address Proof",
            "Income Details (if required)"
        ]
    }
]


# Get all schemes
@app.get("/schemes")
def get_schemes():
    return schemes


# Search schemes
@app.get("/search")
def search_schemes(q: str = ""):
    query = q.lower().strip()

    if not query:
        return []

    results = [
        scheme for scheme in schemes
        if query in scheme["name"].lower()
        or query in scheme["description"].lower()
    ]

    return results
