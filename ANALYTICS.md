# Google Analytics Tracking for Header and Menu Interactions

This document outlines the Google Analytics tracking implementation for header and menu interactions in the Service Manual application.

## Overview

The application tracks user interactions with the DfE Super Navigation Header and Service Navigation to provide insights into user behavior and navigation patterns.

## Tracking Implementation

### Prerequisites

1. **Cookie Consent**: Tracking only occurs when users have accepted analytics cookies
2. **Google Analytics**: GA4 (gtag) and Universal Analytics (ga) are both supported
3. **Environment**: Development environment includes a debug viewer

### Tracked Events

#### 1. Header Logo Click
- **Category**: `Navigation`
- **Action**: `Header Logo Click`
- **Label**: JSON object containing:
  - `action`: "Home Navigation"
  - `location`: "Super Navigation Header"
  - `destination`: "/"
  - `timestamp`: ISO timestamp

#### 2. Mega Menu Toggle
- **Category**: `Navigation`
- **Action**: `Mega Menu Toggle`
- **Label**: JSON object containing:
  - `action`: "Show" or "Hide"
  - `location`: "Super Navigation Header"
  - `timestamp`: ISO timestamp

#### 3. Mega Menu Close
- **Category**: `Navigation`
- **Action**: `Mega Menu Close`
- **Label**: JSON object containing:
  - `action`: "Click Outside"
  - `location`: "Super Navigation Header"
  - `timestamp`: ISO timestamp

#### 4. Mega Menu Link Clicks
- **Category**: `Navigation`
- **Action**: `Mega Menu Link Click`
- **Label**: JSON object containing:
  - `text`: Link text
  - `href`: Link URL
  - `external`: Boolean (true if external link)
  - `column`: "Services and Information" or "Government Activity"
  - `location`: "Super Navigation Header"
  - `timestamp`: ISO timestamp

#### 5. Service Navigation Toggle
- **Category**: `Navigation`
- **Action**: `Service Navigation Toggle`
- **Label**: JSON object containing:
  - `action`: "Show" or "Hide"
  - `location`: "Service Navigation"
  - `timestamp`: ISO timestamp

#### 6. Service Navigation Link Clicks
- **Category**: `Navigation`
- **Action**: `Service Navigation Link Click`
- **Label**: JSON object containing:
  - `text`: Link text
  - `href`: Link URL
  - `active`: Boolean (true if active page)
  - `location`: "Service Navigation"
  - `timestamp`: ISO timestamp

#### 7. Header Element Clicks
- **Category**: `Navigation`
- **Action**: `Header Element Click`
- **Label**: JSON object containing:
  - `type`: Element type (a, button, etc.)
  - `text`: Element text
  - `href`: Element href (if applicable)
  - `location`: "Super Navigation Header"
  - `timestamp`: ISO timestamp

## Technical Implementation

### JavaScript Functions

#### `trackEvent(category, action, label)`
Main tracking function that:
- Checks if cookies are accepted
- Sends events to GA4 (gtag) and Universal Analytics (ga)
- Logs events to console for debugging
- Stores events in sessionStorage for development

#### `getCookie(name)`
Helper function to retrieve cookie values.

### Event Storage

Events are stored in `sessionStorage` under the key `ga_events` for debugging purposes. The last 50 events are kept.

### Development Tools

#### Analytics Viewer
In development environments (localhost/127.0.0.1), a floating "Analytics Events" button appears in the bottom-right corner. Clicking it shows:
- Total number of events recorded
- List of all events with timestamps
- Event details in JSON format

## Google Analytics Configuration

### GA4 (gtag) Events
```javascript
gtag('event', action, {
    event_category: category,
    event_label: label,
    custom_parameter: 'header_navigation',
    page_location: window.location.href,
    page_title: document.title
});
```

### Universal Analytics Events
```javascript
ga('send', 'event', category, action, label);
```

## Usage Examples

### Viewing Analytics in Google Analytics

1. **GA4**: Navigate to Reports > Engagement > Events
2. **Universal Analytics**: Navigate to Behavior > Events > Top Events

### Filtering Events
- **Category**: Filter by "Navigation" to see all navigation events
- **Action**: Filter by specific actions like "Mega Menu Link Click"
- **Label**: Contains detailed JSON data about the interaction

### Common Queries

#### Most Clicked Navigation Items
```
Category: Navigation
Action: Mega Menu Link Click
```

#### Menu Usage Patterns
```
Category: Navigation
Action: Mega Menu Toggle
```

#### Service Navigation Usage
```
Category: Navigation
Action: Service Navigation Link Click
```

## Debugging

### Console Logs
All events are logged to the browser console when cookies are accepted:
```javascript
console.log('GA Event:', {
    category: 'Navigation',
    action: 'Mega Menu Link Click',
    label: '{"text":"Tools and Templates","href":"/tools-and-templates",...}',
    timestamp: '2024-01-15T10:30:00.000Z',
    page: '/',
    userAgent: 'Mozilla/5.0...'
});
```

### Development Viewer
1. Run the application on localhost
2. Look for the "📊 Analytics Events" button in the bottom-right
3. Click to view all recorded events
4. Events are stored in sessionStorage and persist during the session

### Testing Tracking
1. Accept cookies on the site
2. Interact with navigation elements
3. Check browser console for event logs
4. Use the analytics viewer to see recorded events
5. Verify events appear in Google Analytics (may take 24-48 hours)

## Privacy and Compliance

- **Cookie Consent**: Tracking only occurs when users accept analytics cookies
- **Data Minimization**: Only necessary interaction data is collected
- **User Control**: Users can revoke consent by clearing cookies
- **Transparency**: All tracking is documented and visible in code

## Troubleshooting

### Events Not Appearing
1. Check if cookies are accepted
2. Verify Google Analytics is properly configured
3. Check browser console for errors
4. Ensure GA_MEASUREMENT_ID is set in layout.html

### Development Viewer Not Showing
1. Ensure running on localhost or 127.0.0.1
2. Check browser console for JavaScript errors
3. Verify main.js is loading correctly

### GA4 vs Universal Analytics
- Both are supported simultaneously
- GA4 is the primary tracking method
- Universal Analytics is included for backward compatibility

## Future Enhancements

1. **Enhanced Metrics**: Add scroll depth, time on page, etc.
2. **A/B Testing**: Track different navigation configurations
3. **User Journey**: Map complete user navigation paths
4. **Performance**: Track navigation load times
5. **Accessibility**: Track assistive technology usage 