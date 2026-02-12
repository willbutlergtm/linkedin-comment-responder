# LinkedIn Comment Auto-Responder

Automatically monitor your LinkedIn posts and generate contextual replies to boost engagement and drive YouTube traffic.

## What This Does

- Monitors your recent LinkedIn posts (configurable: last 3 posts)
- Detects new comments
- Waits 2-5 minutes (randomized) before replying (natural timing)
- Generates personalized, contextual replies
- Strategically includes YouTube links (~25% of replies)
- Tracks all replies to avoid duplicates
- Sends suggested replies to Telegram for approval (default mode)

## Features

### Smart Reply Strategy

**Question Comments:**
- Answers with value
- Includes YouTube link when relevant
- Invites follow-up conversation

**Agreement Comments:**
- Thanks and acknowledges
- Adds additional insight
- Builds rapport

**Appreciation Comments:**
- Responds graciously
- Offers more value
- Strengthens connection

**Generic Comments:**
- Personalized engagement
- Asks follow-up questions
- Keeps conversation going

### YouTube Link Strategy

**When links are included (~25% of time):**
- Comment asks a question you've covered in video
- Comment shows high interest/engagement
- Contextually relevant to video content

**Link throttling:**
- Max 25% of replies include YouTube links
- Daily quota tracking
- Prevents LinkedIn throttling/spam detection

### Natural Timing

- Random delay: 2-5 minutes after comment detected
- Avoids instant replies (looks robotic)
- Mimics human behavior

## Configuration

Edit `config.json`:

```json
{
  "replyDelayMin": 2,           // Minimum wait (minutes)
  "replyDelayMax": 5,           // Maximum wait (minutes)
  "youtubeLinkFrequency": 0.25, // 25% of replies include YouTube
  "youtubeChannel": "https://youtube.com/@realwillbutler",
  "checkInterval": 10,          // Check every 10 minutes
  "maxCommentsPerRun": 5,       // Max comments to process per check
  "approvalMode": true,         // Send to Telegram for approval first
  "postsToMonitor": 3           // Monitor last 3 posts
}
```

## Usage

### Manual Check

```bash
cd /Users/willbutler/.openclaw/workspace/skills/linkedin-comment-responder
node monitor.js
```

### Automated (via Cron)

Tell Chappie:
"Set up LinkedIn comment monitoring to run every 10 minutes"

Or add manually:
```bash
clawdbot cron add --schedule "*/10 * * * *" --text "Run LinkedIn comment responder"
```

## Reply Approval Flow

**With Approval Mode (recommended):**

1. Comment detected on your post
2. Script waits 2-5 minutes
3. Generates suggested reply
4. Sends to your Telegram:
   ```
   📬 New LinkedIn Comment

   Post: [Your post title]
   Commenter: John Smith
   Comment: "Great insights! How do you handle objections in cold emails?"

   Suggested Reply:
   "John - great question! I actually covered this in depth in my latest video: https://youtube.com/@realwillbutler

   Happy to discuss further if you have follow-up questions."

   React with ✅ to approve or ❌ to skip.
   ```
5. You approve/reject
6. If approved, posts to LinkedIn

**Auto-Reply Mode:**
- Set `"approvalMode": false` in config.json
- Replies post automatically (use with caution)

## Tracking

All replies tracked in `tracking.json`:
- Comment ID (prevents duplicates)
- Commenter name
- Post URL
- Reply text
- Timestamp
- Whether YouTube link was included
- Daily link quota

## Templates

Customize reply templates in `templates.json`:
- Question responses
- Agreement responses
- Appreciation responses
- Generic engagement responses

## Best Practices

1. **Start with approval mode** - Review replies before they go live
2. **Monitor link ratio** - Keep YouTube links under 30% to avoid throttling
3. **Customize templates** - Make them sound like your voice
4. **Check tracking** - Review what's being replied to
5. **Adjust timing** - Tweak delay range based on your schedule

## Safety Features

- **Duplicate prevention** - Never replies to same comment twice
- **Link throttling** - Prevents spam detection
- **Approval mode** - Human oversight by default
- **Natural delays** - Randomized wait times

## Requirements

- Node.js 16+
- LinkedIn account
- Browser automation access (Clawdbot Chrome extension)
- Telegram for approvals (if approval mode enabled)

## Coming Soon

- AI-powered reply generation (Claude/GPT integration)
- Sentiment analysis for better reply matching
- A/B testing different reply styles
- Engagement analytics dashboard

## Notes

- Check LinkedIn's terms of service
- Don't over-automate - keep it natural
- Quality > quantity for engagement
- Personalize templates to match your voice
