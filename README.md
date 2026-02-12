# LinkedIn Comment Auto-Responder

Boost LinkedIn engagement by automatically responding to comments on your posts.

## Quick Start

**1. Test it manually:**
```bash
cd /Users/willbutler/.openclaw/workspace/skills/linkedin-comment-responder
node monitor.js
```

**2. Set up automation:**
Tell Chappie: "Set up LinkedIn comment monitoring to run every 10 minutes"

## Features

- Waits 2-5 minutes before replying (natural timing)
- Strategically includes YouTube links (~25% of replies)
- Sends replies to Telegram for your approval first
- Tracks all replies to prevent duplicates
- Customizable reply templates

## Configuration

Edit `config.json` to customize:
- Reply delay timing
- YouTube link frequency
- Approval mode on/off
- Number of posts to monitor

## Files

- `monitor.js` - Main monitoring script
- `config.json` - Configuration
- `templates.json` - Reply templates (customize these!)
- `tracking.json` - Tracks replied comments
- `SKILL.md` - Full documentation

## Next Steps

1. Review templates in `templates.json` and customize to match your voice
2. Test manually to see how it works
3. Enable automation via cron

See `SKILL.md` for full documentation.
