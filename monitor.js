#!/usr/bin/env node

/**
 * LinkedIn Comment Auto-Responder
 * Monitors your LinkedIn posts and generates/posts contextual replies
 */

const fs = require('fs');
const path = require('path');

const CONFIG_PATH = path.join(__dirname, 'config.json');
const TRACKING_PATH = path.join(__dirname, 'tracking.json');
const TEMPLATES_PATH = path.join(__dirname, 'templates.json');

// Load configuration
const config = JSON.parse(fs.readFileSync(CONFIG_PATH, 'utf8'));

// Load or initialize tracking
let tracking = { repliedComments: [], linksSentToday: 0, lastResetDate: new Date().toISOString().split('T')[0] };
if (fs.existsSync(TRACKING_PATH)) {
  tracking = JSON.parse(fs.readFileSync(TRACKING_PATH, 'utf8'));
}

// Reset daily counters if new day
const today = new Date().toISOString().split('T')[0];
if (tracking.lastResetDate !== today) {
  tracking.linksSentToday = 0;
  tracking.lastResetDate = today;
  saveTracking();
}

// Load reply templates
const templates = JSON.parse(fs.readFileSync(TEMPLATES_PATH, 'utf8'));

function saveTracking() {
  fs.writeFileSync(TRACKING_PATH, JSON.stringify(tracking, null, 2));
}

function getRandomDelay() {
  const min = config.replyDelayMin * 60 * 1000;
  const max = config.replyDelayMax * 60 * 1000;
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function shouldIncludeYoutubeLink(comment) {
  // Check if we're under our daily link quota
  const totalReplies = tracking.repliedComments.filter(r => r.date === today).length;
  const currentRatio = totalReplies > 0 ? tracking.linksSentToday / totalReplies : 0;
  
  if (currentRatio >= config.youtubeLinkFrequency) {
    return false;
  }
  
  // Check if comment warrants a YouTube link (asks question, shows interest)
  const keywords = ['how', 'why', 'what', 'when', 'where', 'tell me', 'explain', 'learn', 'tutorial', 'video', 'watch'];
  const commentLower = comment.toLowerCase();
  return keywords.some(kw => commentLower.includes(kw));
}

function generateReply(comment, commenterName, postTopic, includeYoutubeLink) {
  // This is a placeholder - in reality, you'd use an AI API (Claude, GPT, etc.)
  // For now, returning template-based responses
  
  const commentLower = comment.toLowerCase();
  
  let reply = '';
  
  if (commentLower.includes('?')) {
    // It's a question
    reply = `${commenterName} - great question! `;
    if (includeYoutubeLink) {
      reply += `I actually covered this in depth in my latest video: ${config.youtubeChannel}\n\nHappy to discuss further if you have follow-up questions.`;
    } else {
      reply += `${templates.questionResponses[Math.floor(Math.random() * templates.questionResponses.length)]}`;
    }
  } else if (commentLower.includes('agree') || commentLower.includes('exactly') || commentLower.includes('yes')) {
    // Agreement
    reply = templates.agreementResponses[Math.floor(Math.random() * templates.agreementResponses.length)];
  } else if (commentLower.includes('thanks') || commentLower.includes('helpful')) {
    // Appreciation
    reply = templates.appreciationResponses[Math.floor(Math.random() * templates.appreciationResponses.length)];
  } else {
    // Generic engagement
    reply = `${commenterName} - ${templates.genericResponses[Math.floor(Math.random() * templates.genericResponses.length)]}`;
  }
  
  return reply;
}

async function checkForNewComments() {
  console.log('🔍 Checking LinkedIn posts for new comments...');
  
  // This would use browser automation to:
  // 1. Navigate to your LinkedIn profile
  // 2. Get your last N posts
  // 3. Check each for new comments
  // 4. Extract comment data
  
  // For now, this is a placeholder structure
  // You'd integrate with Clawdbot's browser tool here
  
  console.log('📊 Comment check complete.');
  
  return [];
}

async function processComment(commentData) {
  const { commentId, comment, commenterName, postUrl, postTopic } = commentData;
  
  // Check if already replied
  if (tracking.repliedComments.some(r => r.commentId === commentId)) {
    console.log(`⏭️  Already replied to comment ${commentId}`);
    return;
  }
  
  // Wait random delay (2-5 minutes)
  const delay = getRandomDelay();
  console.log(`⏳ Waiting ${Math.floor(delay / 60000)} minutes before replying...`);
  await new Promise(resolve => setTimeout(resolve, delay));
  
  // Determine if should include YouTube link
  const includeYoutubeLink = shouldIncludeYoutubeLink(comment);
  
  // Generate reply
  const reply = generateReply(comment, commenterName, postTopic, includeYoutubeLink);
  
  // Track reply
  tracking.repliedComments.push({
    commentId,
    commenterName,
    postUrl,
    reply,
    timestamp: new Date().toISOString(),
    date: today,
    includedYoutubeLink: includeYoutubeLink
  });
  
  if (includeYoutubeLink) {
    tracking.linksSentToday++;
  }
  
  saveTracking();
  
  // If approval mode, send to Telegram for review
  if (config.approvalMode) {
    console.log('📤 Sending reply for approval...');
    console.log(`\nComment: ${comment}`);
    console.log(`Suggested reply: ${reply}`);
    console.log(`\nSend this to Telegram for Will to approve.`);
    // TODO: Integrate with Clawdbot message tool to send to Telegram
  } else {
    // Auto-post (use browser automation)
    console.log('✅ Auto-posting reply...');
    // TODO: Use browser automation to post reply
  }
}

async function main() {
  console.log('🚀 LinkedIn Comment Responder starting...');
  
  const newComments = await checkForNewComments();
  
  if (newComments.length === 0) {
    console.log('✅ No new comments to process.');
    return;
  }
  
  console.log(`📬 Found ${newComments.length} new comment(s)`);
  
  for (const commentData of newComments) {
    await processComment(commentData);
  }
  
  console.log('✅ Comment processing complete.');
}

// Run if called directly
if (require.main === module) {
  main().catch(console.error);
}

module.exports = { main };
