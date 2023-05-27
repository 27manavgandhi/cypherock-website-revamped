import datetime
import gdown
import pypandoc
import json
import os
from re import sub
import requests
import shutil

def kebab(s):
    st = sub('[^A-Za-z0-9\s]+', '', s)

    return "-".join(
        sub(
            r"(\s|_|-)+",
            " ",
            sub(
                r"[A-Z]{2,}(?=[A-Z][a-z]+[0-9]*|\b)|[A-Z]?[a-z]+[0-9]*|[A-Z]|[0-9]+",
                lambda mo: " " + mo.group(0).lower(),
                st,
            ),
        ).split()
    )

rootPath = os.getcwd()
f = open(rootPath + "/scripts/addBlog/input.json" , "rb")
jsonObject = json.load(f)
f.close()

slug = kebab(jsonObject['slugTitle'])
footerFile = rootPath + f'/scripts/addBlog/footer.txt'
fileName = f'{slug}.md'
# Change this link to your Google Doc's sharing link
google_doc_link = jsonObject['doc'];
imageName = 'hero.jpg'

def downloadImage():
    url = jsonObject['image']

    file_id = url.split('/')[-2]

    download_link = f'https://drive.google.com/uc?id={file_id}'

    imageFolderPath = rootPath + f'/public/assets/images/blogs/{slug}'

    if not os.path.exists(imageFolderPath):
        os.makedirs(imageFolderPath)

    gdown.download(download_link, output=imageFolderPath + f'/{imageName}')

def downloadAndFormatDoc():
    file_id = google_doc_link.split('/')[-2]
    google_doc_download_link = f'https://docs.google.com/document/d/{file_id}/export?format=docx'

    output_file = 'my_document.docx'
    gdown.download(google_doc_download_link, output_file, quiet=False)

    markdown_file = pypandoc.convert_file(output_file, to='markdown', format='docx', outputfile=fileName)
    os.remove(output_file)

def addMeta():
    text = []
    title = jsonObject['title'];
    desc = jsonObject['desc'];
    with open(fileName,"r") as file: 
        date = datetime.datetime.now().strftime("%b %d, %G")
        text=file.readlines() 
        text.insert(0, '---\n')
        text.insert(1, f'layout: "@layouts/BlogLayout.astro"\n')
        text.insert(2, f'title: "{title}"\n')
        text.insert(3, f'description: "{desc}.."\n')
        text.insert(4, f'date: "{date}"\n')
        text.insert(5, 'readTime: 7\n')
        text.insert(6, f'heroImage: "/assets/images/blogs/{slug}/hero.jpg"\n')
        text.insert(7, f'creator: "Team Cypherock"\n')
        text.insert(8, f'creatorImg: "/assets/images/personalities/cypherock.png"\n')
        text.insert(9, f'\n')
        text.insert(10, f'seoTitle: "{title}"\n')
        text.insert(11, f'seoDescription: "{desc}"\n')
        text.insert(12, '---\n\n')

        with open(footerFile,"r") as footer: 
            footerText = footer.readlines()
            text = text + footerText

    with open(fileName,"w") as file: 
        file.writelines(text)

def addToWebsite():
    shutil.copyfile(fileName, rootPath + f'/src/pages/blogs/{fileName}')
    os.remove(fileName)

# downloadImage()
downloadAndFormatDoc()
addMeta()
addToWebsite()
