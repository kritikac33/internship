# AI-Based Internship Recommendation Engine

A 2-page website for the PM Internship Scheme that helps candidates find relevant internships based on their profile, skills, and interests.

## Features

### Dashboard Page (`index.html`)
- **About Section**: Explains the problem and solution
- **How It Works**: 4-step process explanation
- **Benefits**: Key advantages of the system
- **Responsive Design**: Works on all devices

### Profile Page (`profile.html`)
- **User Profile Form**: Collects candidate information
  - Name, Education, Skills
  - Sector Interests (checkboxes)
  - Location (State and City)
  - GitHub Account Link
- **Live Resume Preview**: Professional resume template that updates in real-time
- **AI Recommendations**: Shows 3-5 personalized internship suggestions
- **Apply & Bookmark**: Interactive buttons for each recommendation

## Color Theme
- **Light Blue**: #7399c6
- **Dark Blue**: #00355f
- **Sky Blue**: #acd4f1
- **Dark Grey/Black**: #231f20
- **Mid Grey**: #58575a
- **White**: #ffffff

## How to Use

1. **Open the Website**: Open `index.html` in your web browser
2. **Navigate**: Use the navigation menu to switch between Dashboard and Profile
3. **Create Profile**: Fill in your details on the Profile page
4. **View Resume**: Watch your professional resume update as you type
5. **Get Recommendations**: Submit the form to see personalized internship suggestions
6. **Apply**: Click "Apply Now" or "Bookmark" on recommended internships

## Technical Details

- **HTML5**: Semantic structure with accessibility features
- **CSS3**: Modern styling with Flexbox and Grid layouts
- **JavaScript**: Live preview functionality and recommendation algorithm
- **Responsive**: Mobile-first design that works on all screen sizes
- **Mock Data**: 8 sample internships across different sectors

## Recommendation Algorithm

The system scores internships based on:
- **Sector Match** (40% weight): User's selected sector interests
- **Education Match** (20% weight): User's education level
- **Skills Match** (30% weight): Overlap between user skills and required skills
- **Location Bonus** (10% weight): Geographic preference

## Browser Compatibility

- Chrome (recommended)
- Firefox
- Safari
- Edge
- Mobile browsers

## File Structure

```
├── index.html          # Dashboard page
├── profile.html        # Profile page with form and recommendations
├── styles.css          # All styling and responsive design
├── script.js           # JavaScript functionality
└── README.md           # This file
```

## Future Enhancements

- Integration with actual PM Internship Scheme portal
- Regional language support
- User authentication and profile saving
- Real-time internship data
- Advanced ML-based recommendations
- Application tracking system
