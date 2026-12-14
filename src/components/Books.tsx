'use client';
import Image from 'next/image';
import {assetPath} from '@/data/paths';
import Link from 'next/link';
import {useState} from 'react';
import {books, type Book} from '@/data/books';
import {commerce,safePurchaseUrl} from '@/data/commerce';
import {literaryWorlds} from '@/data/worlds';
export function BookCard({book,index=0}:{book:Book;index?:number}){return <article className="book-card" data-world={literaryWorlds[book.slug].theme}><Link href={'/books/'+book.slug} className={'cover-stage cover-'+index} aria-label={'Explore '+book.title}><span className="book-number">0{index+1} / THE COLLECTION</span><Image className={book.coverCrop==='front'?'front-cover-crop':undefined} src={assetPath(book.cover)} alt={book.title+' book cover'} width={390} height={590}/><span className="cover-arrow">↗</span></Link><div className="book-caption"><span className="eyebrow">{book.category}</span><h3><Link href={'/books/'+book.slug}>{book.title}</Link></h3><p>{book.description}</p><Link className="text-link" href={'/books/'+book.slug}>Explore the book <span>↗</span></Link></div></article>}
export function BookGallery(){const [filter,setFilter]=useState('All works');const categories=['All works','Science fiction','Short stories','Memoir & military history','Political nonfiction'];return <><div className="filters" aria-label="Filter books">{categories.map(c=><button key={c} aria-pressed={c===filter} onClick={()=>setFilter(c)}>{c}</button>)}</div><p className="sr-only" aria-live="polite">{books.filter(b=>filter==='All works'||b.category===filter).length} books shown</p><div className="book-grid">{books.filter(b=>filter==='All works'||b.category===filter).map(b=><BookCard key={b.slug} book={b} index={books.indexOf(b)}/>)}</div></>}
export function Purchase({slug}:{slug:string}){
 const entry=commerce[slug];
 return <section className="purchase" aria-label="Purchase options"><span className="eyebrow">YOUR NEXT READ</span><h2>Make room on<br/><i>your bookshelf.</i></h2><p>Choose your edition. Purchase links coming soon.</p><div className="edition-options">{entry.formats.map(f=>{
 const direct=safePurchaseUrl(f.ingramPurchaseUrl);const retailers=f.retailerPurchaseUrls?.filter(r=>safePurchaseUrl(r.url))||[];
 return <div className="edition-option" key={f.label}><h3>{f.label}</h3>{f.isbn&&<p>ISBN {f.isbn}</p>}{f.price!==undefined&&f.currency&&<p>{new Intl.NumberFormat('en-US',{style:'currency',currency:f.currency}).format(f.price)}</p>}{direct&&<a className="button" href={direct} target="_blank" rel="noopener noreferrer">Buy {f.label} from IngramSpark ↗</a>}{retailers.map(r=><a className="button" key={r.url} href={r.url} target="_blank" rel="noopener noreferrer">Buy {f.label} from {r.name} ↗</a>)}{!direct&&!retailers.length&&<button className="button unavailable" disabled aria-label={f.label+' purchase link coming soon'}>{f.label} — Link coming soon</button>}</div>;
 })}</div><Link className="text-link" href="/contact">Ask about this book <span>↗</span></Link></section>;
}