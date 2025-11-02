import re
def process_text(text, shift, mode):
    """
    Encrypts or decrypts text using a Caesar cipher.

    Args:
        text (str): The input text.
        shift (int): The number of positions to shift.
        mode (str): 'encrypt' or 'decrypt'.

    Returns:
        str: The processed text.
    """
    result = ""
    
    if mode == 'decrypt':
        shift = -shift
    elif mode != 'encrypt':
        # Safety check for invalid mode
        return "Invalid mode selected"

    for char in text:
        # Check if the character is an uppercase letter
        if 'A' <= char <= 'Z':
            new_ord = ord(char) + shift
            if new_ord > ord('Z'):
                new_ord -= 26
            elif new_ord < ord('A'):
                new_ord += 26
            result += chr(new_ord)
        # Check if the character is a lowercase letter
        elif 'a' <= char <= 'z':
            new_ord = ord(char) + shift
            if new_ord > ord('z'):
                new_ord -= 26
            elif new_ord < ord('a'):
                new_ord += 26
            result += chr(new_ord)
        else:
            # Pass through non-alphabetic characters
            result += char
            
    return result

# A set of common English words for analysis
COMMON_WORDS = {
    "the", "be", "to", "of", "and", "a", "in", "that", "have", "i",
    "it", "for", "not", "on", "with", "he", "as", "you", "do", "at",
    "this", "but", "his", "by", "from", "they", "we", "say", "her",
    "she", "or", "an", "will", "my", "one", "all", "would", "there",
    "their", "what", "so", "up", "out", "if", "about", "who", "get",
    "which", "go", "me", "when", "make", "can", "like", "time", "no",
    "just", "him", "know", "take", "people", "into", "year", "your"
}

def brute_force(text):
    """
    Returns a dictionary of all 25 possible decryptions
    and identifies the most likely one.
    """
    results = {}
    best_guess_key = ""
    max_score = 0

    for key in range(1, 26):
        # 1. Decrypt the text
        decrypted_text = process_text(text, key, mode='decrypt')
        current_key_name = f"Key {key}"
        results[current_key_name] = decrypted_text
        
        # 2. Score the decrypted text
        current_score = 0
        # Find all words (ignoring punctuation) and make them lowercase
        words = re.findall(r'\b\w+\b', decrypted_text.lower())
        
        for word in words:
            if word in COMMON_WORDS:
                current_score += 1
        
        # 3. Check if this is the highest score so far
        if current_score > max_score:
            max_score = current_score
            best_guess_key = current_key_name
    
    # If no words were found at all, just default to Key 1
    if not best_guess_key and results:
        best_guess_key = "Key 1"
        
    # Return both the results and the name of the best key
    return results, best_guess_key