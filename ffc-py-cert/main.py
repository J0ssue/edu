print('Hello world')

# GET original_string

# SET reversed_string = ""

# FOR EACH character IN original_string:
#   ADD character TO THE BEGINNING OF reversed_string

# RETURN reversed_string

def reverseStr(original_string: str):
    if not isinstance(original_string, str):
        raise ValueError('Value must be of type string')
    if original_string == '':
        raise ValueError('Value cannot be an empty string')

    print(original_string)

    # reversed_string = original_string[::-1]
    # reversed_string = ''
    # for  char in original_string:
    #     reversed_string = char + reversed_string
    reversed_string = original_string

    return reversed_string

print(reverseStr('hello'))