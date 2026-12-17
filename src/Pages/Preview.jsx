import React, { useEffect } from 'react'
import { Link } from 'react-router-dom'

function Preview() {


  
      let data = JSON.parse(localStorage.getItem("info"))
        

    return (
        <>
            <div className="min-h-screen bg-zinc-100 px-4 py-12 font-[Inter] text-zinc-900">
                <div className="mx-auto flex max-w-4xl flex-col gap-6">

                    <header className="flex flex-wrap items-end justify-between gap-3">
                        <div>
                            <h1 className="text-3xl font-bold">Review your information</h1>
                            <p className="text-[15px] text-zinc-600">Check everything below. Go back to edit if something is wrong.</p>
                        </div>
                        <Link to={"/"}><button type="button" className="min-h-11 rounded-lg border border-zinc-400 bg-white px-4 text-sm font-semibold">← Back to edit</button></Link>
                        
                    </header>

                    {/* 1. Personal info */}
                    <section className="rounded-2xl border border-zinc-200 bg-white p-7">
                        <h2 className="mb-4 text-xl font-bold text-indigo-800">1. Personal info</h2>
                        <dl className="grid grid-cols-1 gap-x-8 gap-y-4 sm:grid-cols-2">
                            <div><dt className="text-xs font-semibold text-zinc-600">Full name</dt><dd className="text-[15px]">{data.Name}</dd></div>
                            <div><dt className="text-xs font-semibold text-zinc-600">Job title</dt><dd className="text-[15px]">{data.Jobtitle}</dd></div>
                            <div><dt className="text-xs font-semibold text-zinc-600">Email</dt><dd className="text-[15px]">{data.Email}</dd></div>
                            <div><dt className="text-xs font-semibold text-zinc-600">Phone</dt><dd className="text-[15px]">{data.Phone}</dd></div>
                            <div><dt className="text-xs font-semibold text-zinc-600">City / address</dt><dd className="text-[15px]">{data.Address}</dd></div>
                            <div><dt className="text-xs font-semibold text-zinc-600">Website / GitHub</dt><dd className="text-[15px]">{data.Github}</dd></div>
                        </dl>
                    </section>

                    {/* 2. Summary */}
                    <section className="rounded-2xl border border-zinc-200 bg-white p-7">
                        <h2 className="mb-4 text-xl font-bold text-indigo-800">2. Summary</h2>
                        <p className="text-[15px] leading-relaxed">{data.Profile}</p>
                    </section>

                    {/* 3. Experience */}
                    <section className="rounded-2xl border border-zinc-200 bg-white p-7">
                        <h2 className="mb-4 text-xl font-bold text-indigo-800">3. Experience</h2>
                        <div className="flex flex-col gap-4">
                            <dl className="grid grid-cols-1 gap-x-8 gap-y-3 rounded-xl border border-zinc-200 bg-zinc-50 p-5 sm:grid-cols-3">
                                <div><dt className="text-xs font-semibold text-zinc-600">Job title</dt><dd className="text-[15px]">{data.Job}</dd></div>
                                <div><dt className="text-xs font-semibold text-zinc-600">Company</dt><dd className="text-[15px]">{`[${data.Company}]`}</dd></div>
                                <div><dt className="text-xs font-semibold text-zinc-600">Period</dt><dd className="text-[15px]">{data.Period}</dd></div>
                                <div className="sm:col-span-3"><dt className="text-xs font-semibold text-zinc-600">Description</dt><dd className="text-[15px]">{data.Description}</dd></div>
                            </dl>
                            
                        </div>
                    </section>

                    {/* 4. Education */}
                    <section className="rounded-2xl border border-zinc-200 bg-white p-7">
                        <h2 className="mb-4 text-xl font-bold text-indigo-800">4. Education</h2>
                        <dl className="grid grid-cols-1 gap-x-8 gap-y-3 rounded-xl border border-zinc-200 bg-zinc-50 p-5 sm:grid-cols-3">
                            <div><dt className="text-xs font-semibold text-zinc-600">Degree</dt><dd className="text-[15px]">{data.Degree}</dd></div>
                            <div><dt className="text-xs font-semibold text-zinc-600">School / university</dt><dd className="text-[15px]">{`[${data.School}]`}</dd></div>
                            <div><dt className="text-xs font-semibold text-zinc-600">Period</dt><dd className="text-[15px]">{data.ScPeriod}</dd></div>
                        </dl>
                    </section>

                    {/* 5. Projects */}
                    <section className="rounded-2xl border border-zinc-200 bg-white p-7">
                        <h2 className="mb-4 text-xl font-bold text-indigo-800">5. Projects</h2>
                        <div className="flex flex-col gap-4">
                            <dl className="grid grid-cols-1 gap-3 rounded-xl border border-zinc-200 bg-zinc-50 p-5">
                                <div><dt className="text-xs font-semibold text-zinc-600">Project name</dt><dd className="text-[15px]">{data.Project}</dd></div>
                                <div><dt className="text-xs font-semibold text-zinc-600">Description</dt><dd className="text-[15px]">{data.ProjectDes}</dd></div>
                            </dl>
                    
                        </div>
                    </section>

                    {/* 6. Skills and languages */}
                    <section className="rounded-2xl border border-zinc-200 bg-white p-7">
                        <h2 className="mb-4 text-xl font-bold text-indigo-800">6. Skills and languages</h2>
                        <dl className="flex flex-col gap-4">
                            <div>
                                <dt className="mb-2 text-xs font-semibold text-zinc-600">Skills</dt>
                                <dd className="flex flex-wrap gap-2">
                                    <span className="rounded-full bg-indigo-50 px-3 py-1.5 text-[13px] font-medium text-indigo-950">{data.Skills}</span>
                                  
                                </dd>
                            </div>
                            <div>
                                <dt className="mb-2 text-xs font-semibold text-zinc-600">Languages</dt>
                                <dd className="flex flex-wrap gap-2">
                                    <span className="rounded-full bg-indigo-50 px-3 py-1.5 text-[13px] font-medium text-indigo-950">{data.Languages}</span>
                                 
                                </dd>
                            </div>
                        </dl>
                    </section>

                    {/* Buttons */}
                    <div className="flex flex-wrap justify-end gap-3">
                        <Link to={"/templetes"}><button type="button" className="min-h-12 rounded-lg bg-indigo-800 px-6 text-[15px] font-semibold text-white hover:bg-indigo-900">Choose a template</button></Link>
                        
                    </div>

                </div>
            </div>
        </>
    )
}

export default Preview
