import os 
import django

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'backend.settings')
django.setup()

#django needs to be setup before any imports 
import json 
from comments.models import Comment

#clear everytime we run so we don't get duplicates 
Comment.objects.all().delete()

def convert_empty_to_zero(str):
    if str == '':
        return 0
    else:
        return str

with open('comments2.json', 'r') as f:
    data = json.load(f)

    for item in data['comments']:
        Comment.objects.create(
            commentId = int(convert_empty_to_zero(item['id'])),
            author=item['author'],
            parent = int(convert_empty_to_zero(item['parent'])),
            text=item['text'],
            date=item['date'],
            likes=item.get('likes', 0),
            image=item.get('image', '')
        )

print(f"loaded {Comment.objects.count()} comments. ")
