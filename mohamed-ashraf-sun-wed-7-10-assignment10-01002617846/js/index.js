var quote= document.getElementById('quote');
var author= document.getElementById('author');
var quotesList=[
  {'author': '-- Mae West', 
     'quote': '"You only live once, but if you do it right, once is enough."'
    },
  {'author': '-- Mahatma Gandhi', 
     'quote': '"Be the change that you wish to see in the world."'
    },
  {'author': '-- Mark Twain', 
     'quote': '"If you tell the truth, you donot have to remember anything."'
    },
  {'author': '-- Oscar Wilde', 
     'quote': '"To live is the rarest thing in the world. Most people exist, that is all."'
    },
  {'author': '-- Elbert Hubbard', 
     'quote': '"A friend is someone who knows all about you and still loves you."'
    },
  {'author': '-- Oscar Wilde', 
     'quote': '"Always forgive your enemies; nothing annoys them so much."'
    },
]

var x;
function generateQuote(){
    var random = Math.trunc(Math.random()*quotesList.length );
    if (x===random) {
        random++;
    }
    quote.textContent = quotesList[random].quote;
    author.textContent = quotesList[random].author;
    x=random;
}
