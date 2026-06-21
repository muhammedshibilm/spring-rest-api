package com.example.quoteapi;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.ArrayList;
import java.util.List;
import java.util.Random;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/quotes")
@CrossOrigin(origins = "*")
public class QuoteController {

    private final List<Quote> quotes = new ArrayList<>();
    private final Random random = new Random();

    public QuoteController() {
        // Pre-populate quotes
        quotes.add(new Quote(1L, "Talk is cheap. Show me the code.", "Linus Torvalds", "technology"));
        quotes.add(new Quote(2L, "The only way to do great work is to love what you do.", "Steve Jobs", "inspirational"));
        quotes.add(new Quote(3L, "Programs must be written for people to read, and only incidentally for machines to execute.", "Harold Abelson", "technology"));
        quotes.add(new Quote(4L, "Simplicity is the ultimate sophistication.", "Leonardo da Vinci", "inspirational"));
        quotes.add(new Quote(5L, "Make it work, make it right, make it fast.", "Kent Beck", "technology"));
        quotes.add(new Quote(6L, "Strive not to be a success, but rather to be of value.", "Albert Einstein", "inspirational"));
        quotes.add(new Quote(7L, "The best error message is the one that never shows up.", "Thomas Fuchs", "technology"));
        quotes.add(new Quote(8L, "First, solve the problem. Then, write the code.", "John Johnson", "technology"));
        quotes.add(new Quote(9L, "It's not a bug - it's an undocumented feature.", "Anonymous", "humor"));
        quotes.add(new Quote(10L, "Computers are good at following instructions, but not at reading your mind.", "Donald Knuth", "technology"));
        quotes.add(new Quote(11L, "Complexity is the enemy of execution.", "Tony Robbins", "inspirational"));
        quotes.add(new Quote(12L, "Before software can be reusable it first has to be usable.", "Ralph Johnson", "technology"));
    }

    // GET /api/quotes
    @GetMapping
    public List<Quote> getAllQuotes(@RequestParam(required = false) String category) {
        if (category != null && !category.isEmpty()) {
            return quotes.stream()
                    .filter(q -> q.getCategory().equalsIgnoreCase(category))
                    .collect(Collectors.toList());
        }
        return quotes;
    }

    // GET /api/quotes/random
    @GetMapping("/random")
    public ResponseEntity<Quote> getRandomQuote() {
        if (quotes.isEmpty()) {
            return ResponseEntity.notFound().build();
        }
        int index = random.nextInt(quotes.size());
        return ResponseEntity.ok(quotes.get(index));
    }

    // GET /api/quotes/{id}
    @GetMapping("/{id}")
    public ResponseEntity<Quote> getQuoteById(@PathVariable Long id) {
        return quotes.stream()
                .filter(q -> q.getId().equals(id))
                .findFirst()
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // POST /api/quotes
    @PostMapping
    public ResponseEntity<Quote> createQuote(@RequestBody Quote newQuote) {
        if (newQuote.getText() == null || newQuote.getText().trim().isEmpty() ||
            newQuote.getAuthor() == null || newQuote.getAuthor().trim().isEmpty() ||
            newQuote.getCategory() == null || newQuote.getCategory().trim().isEmpty()) {
            return ResponseEntity.badRequest().build();
        }
        
        long newId = quotes.stream()
                .mapToLong(Quote::getId)
                .max()
                .orElse(0L) + 1;
                
        Quote quote = new Quote(newId, newQuote.getText().trim(), newQuote.getAuthor().trim(), newQuote.getCategory().trim().toLowerCase());
        quotes.add(quote);
        return ResponseEntity.status(HttpStatus.CREATED).body(quote);
    }
}
