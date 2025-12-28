const marked = require('marked');
const sanitizeHtmlLibrary=require('sanitize-html')
const TurndownsService = require('turndown')

function sanitizeMarkdownContent(markdownContent){
    const turndownService = new TurndownsService();
    //Convert markdown to html
    const convertedHtml=marked.parse(markdownContent);

    //sanitize html
    const sanitizedHtml = sanitizeHtmlLibrary(convertedHtml,{
        allowedTags: sanitizeHtmlLibrary.defaults.allowedTags.concat(['img'])
    });

    //convert the sanitize html back to markdown
    const sanitizedMarkdown= turndownService.turndown(sanitizedHtml);

    return sanitizedMarkdown;

}

module.exports= sanitizeMarkdownContent;