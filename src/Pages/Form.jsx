import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { CircularProgress } from 'react-loader-spinner'

function Form() {
    let [isShow, setIsShow] = useState('false')

    let data = JSON.parse(localStorage.getItem("info")) || {}
    console.log(data)

    let [name, setName] = useState(data.Name)
    let [jobtitle, setJobtitle] = useState(data.Jobtitle)
    let [email, setEmail] = useState(data.Email)
    let [phone, setPhone] = useState(data.Phone)
    let [address, setAddress] = useState(data.Address)
    let [github, setGithub] = useState(data.Github)
    let [profile, setProfile] = useState(data.Profile)
    let [job, setJob] = useState(data.Job)
    let [company, setCompany] = useState(data.Company)
    let [period, setPeriod] = useState(data.Period)
    let [description, setDescription] = useState(data.Description)
    let [degree, setDegree] = useState(data.Degree)
    let [school, setSchool] = useState(data.School)
    let [scPeriod, setScPeriod] = useState(data.ScPeriod)
    let [project, setProject] = useState(data.Project)
    let [projectDes, setProjectDes] = useState(data.ProjectDes)
    let [skills, setSkills] = useState(data.Skills)
    let [languages, setLanguages] = useState(data.Languages)


    let navigate = useNavigate()
    let [loader, setLoader] = useState(false)


    let handlePreview = () => {
        setLoader(true)
        let info = {
            Name:name,
            Jobtitle: jobtitle,
            Email:email,
            Phone:phone,
            Address:address,
            Github:github,
            Profile:profile,
            Job:job,
            Company:company,
            Period:period,
            Description:description,
            Degree:degree,
            School:school,
            ScPeriod: scPeriod,
            Project:project,
            ProjectDes:projectDes,
            Skills:skills,
            Languages:languages
        }
        localStorage.setItem("info",JSON.stringify(info))
        setTimeout(() => {
            navigate("/preview")
            setLoader(false)
        }, 5000);
    }


    let clear = () => {
        setName('')
        setJobtitle('')
        setEmail('')
        setPhone('')
        setAddress('')
        setGithub('')
        setProfile('')
        setJob('')
        setCompany('')
        setPeriod('')
        setDescription('')
        setDegree('')
        setSchool('')
        setScPeriod('')
        setProject('')
        setProjectDes('')
        setSkills('')
        setLanguages('')
        document.querySelector('input[name=radio][value="false"]').checked = false
    }

    return (
        <>
            <div className="min-h-screen bg-zinc-100 px-4 py-12 font-[Inter] text-zinc-900">
                <div className="mx-auto flex max-w-4xl flex-col gap-6">

                    <header>
                        <h1 className="text-3xl font-bold">Build your CV</h1>
                        <p className="text-[15px] text-zinc-600">Fill in your details once. All 40 templates use the same information.</p>
                    </header>

                    {/* 1. Personal info */}
                    <section className="flex flex-col gap-4 rounded-2xl border border-zinc-200 bg-white p-7">
                        <h2 className="text-xl font-bold text-indigo-800">1. Personal info</h2>
                        <div className="flex flex-wrap gap-4">
                            <label className="flex min-w-0 flex-1 basis-64 flex-col gap-1.5 text-[13px] font-semibold text-zinc-700">
                                Full name
                                <input type="text" placeholder="Your Name" value={name} onChange={(e) => setName(e.target.value)} className="min-h-11 w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm font-normal text-zinc-900 focus:border-indigo-800 focus:outline-2 focus:outline-indigo-800"/>
                            </label>
                            <label className="flex min-w-0 flex-1 basis-64 flex-col gap-1.5 text-[13px] font-semibold text-zinc-700">
                                Job title
                                <input type="text" placeholder="Front-end Developer" value={jobtitle} onChange={(e) => setJobtitle(e.target.value)} className="min-h-11 w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm font-normal text-zinc-900 focus:border-indigo-800 focus:outline-2 focus:outline-indigo-800" />
                            </label>
                        </div>
                        <div className="flex flex-wrap gap-4">
                            <label className="flex min-w-0 flex-1 basis-64 flex-col gap-1.5 text-[13px] font-semibold text-zinc-700">
                                Email
                                <input type="email" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} className="min-h-11 w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm font-normal text-zinc-900 focus:border-indigo-800 focus:outline-2 focus:outline-indigo-800" />
                            </label>
                            <label className="flex min-w-0 flex-1 basis-64 flex-col gap-1.5 text-[13px] font-semibold text-zinc-700">
                                Phone
                                <input type="tel" placeholder="+880 1XXX-XXXXXX" value={phone} onChange={(e) => setPhone(e.target.value)} className="min-h-11 w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm font-normal text-zinc-900 focus:border-indigo-800 focus:outline-2 focus:outline-indigo-800" />
                            </label>
                        </div>
                        <div className="flex flex-wrap gap-4">
                            <label className="flex min-w-0 flex-1 basis-64 flex-col gap-1.5 text-[13px] font-semibold text-zinc-700">
                                City / address
                                <input type="text" placeholder="Dhaka, Bangladesh" value={address} onChange={(e) => setAddress(e.target.value)} className="min-h-11 w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm font-normal text-zinc-900 focus:border-indigo-800 focus:outline-2 focus:outline-indigo-800" />
                            </label>
                            <label className="flex min-w-0 flex-1 basis-64 flex-col gap-1.5 text-[13px] font-semibold text-zinc-700">
                                Website / GitHub
                                <input type="url" placeholder="github.com/yourname" value={github} onChange={(e) => setGithub(e.target.value)} className="min-h-11 w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm font-normal text-zinc-900 focus:border-indigo-800 focus:outline-2 focus:outline-indigo-800" />
                            </label>
                        </div>
                    </section>

                    {/* 2. Summary */}
                    <section className="flex flex-col gap-4 rounded-2xl border border-zinc-200 bg-white p-7">
                        <h2 className="text-xl font-bold text-indigo-800">2. Summary</h2>
                        <label className="flex min-w-0 flex-col gap-1.5 text-[13px] font-semibold text-zinc-700">
                            Profile / objective
                            <textarea rows="4" maxLength="300" placeholder="Two or three lines about what you do and what you are good at." value={profile} onChange={(e) => setProfile(e.target.value)} className="w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm font-normal leading-normal text-zinc-900 focus:border-indigo-800 focus:outline-2 focus:outline-indigo-800"></textarea>
                            <span className="text-xs font-normal text-zinc-600">Up to 300 characters.</span>
                        </label>
                    </section>

                    {/* 3. Experience */}

                    <section className="flex flex-col gap-4 rounded-2xl border border-zinc-200 bg-white p-7">
                        <h2 className="text-xl font-bold text-indigo-800">3. Experience</h2>
                        <div className='flex items-center gap-x-2.5'>
                            <input type="radio" name="radio" id="fresher" onChange={(e) => {
                                setIsShow(e.target.value)
                                setJob("I am Fresher")
                                setCompany('')
                                setPeriod('')
                                setDescription('')
                            }} value={'false'} />
                            <label htmlFor="fresher">I am a Fresher.</label>
                        </div>
                        <div className='flex items-center gap-x-2.5'>
                            <input type="radio" name="radio" id="exprience" onChange={(e) => setIsShow(e.target.value)} value={'true'} />
                            <label htmlFor="exprience">I have Exprience.</label>
                        </div>

                        {
                            isShow === 'true'
                                ?
                                <div className="flex flex-col gap-4 rounded-xl border border-dashed border-zinc-400 bg-zinc-50 p-5">
                                    <div className="flex flex-wrap gap-4">
                                        <label className="flex min-w-0 flex-1 basis-64 flex-col gap-1.5 text-[13px] font-semibold text-zinc-700">
                                            Job title
                                            <input type="text" placeholder="Front-end Developer" value={job} onChange={(e) => setJob(e.target.value)} className="min-h-11 w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm font-normal text-zinc-900 focus:border-indigo-800 focus:outline-2 focus:outline-indigo-800" />
                                        </label>
                                        <label className="flex min-w-0 flex-1 basis-64 flex-col gap-1.5 text-[13px] font-semibold text-zinc-700">
                                            Company
                                            <input type="text" placeholder="[Company]" value={company} onChange={(e) => setCompany(e.target.value)} className="min-h-11 w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm font-normal text-zinc-900 focus:border-indigo-800 focus:outline-2 focus:outline-indigo-800" />
                                        </label>
                                        <label className="flex min-w-0 flex-1 basis-64 flex-col gap-1.5 text-[13px] font-semibold text-zinc-700">
                                            Period
                                            <input type="text" placeholder="2024 – Present" value={period} onChange={(e) => setPeriod(e.target.value)} className="min-h-11 w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm font-normal text-zinc-900 focus:border-indigo-800 focus:outline-2 focus:outline-indigo-800" />
                                        </label>
                                    </div>
                                    <label className="flex min-w-0 flex-col gap-1.5 text-[13px] font-semibold text-zinc-700">
                                        Description
                                        <textarea rows="3" placeholder="What you built or improved." value={description} onChange={(e) => setDescription(e.target.value)} className="w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm font-normal leading-normal text-zinc-900 focus:border-indigo-800 focus:outline-2 focus:outline-indigo-800"></textarea>
                                    </label>
                                
                                </div>


                                : ''
                        }



                    </section>

                    {/* 4. Education */}
                    <section className="flex flex-col gap-4 rounded-2xl border border-zinc-200 bg-white p-7">
                        <h2 className="text-xl font-bold text-indigo-800">4. Education</h2>
                        <div className="flex flex-col gap-4 rounded-xl border border-dashed border-zinc-400 bg-zinc-50 p-5">
                            <div className="flex flex-wrap gap-4">
                                <label className="flex min-w-0 flex-1 basis-64 flex-col gap-1.5 text-[13px] font-semibold text-zinc-700">
                                    Last Degree
                                    <input type="text" placeholder="BSc in Computer Science" value={degree} onChange={(e) => setDegree(e.target.value)} className="min-h-11 w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm font-normal text-zinc-900 focus:border-indigo-800 focus:outline-2 focus:outline-indigo-800" />
                                </label>
                                <label className="flex min-w-0 flex-1 basis-64 flex-col gap-1.5 text-[13px] font-semibold text-zinc-700">
                                    School / university
                                    <input type="text" placeholder="[University Name]" value={school} onChange={(e) => setSchool(e.target.value)} className="min-h-11 w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm font-normal text-zinc-900 focus:border-indigo-800 focus:outline-2 focus:outline-indigo-800" />
                                </label>
                                <label className="flex min-w-0 flex-1 basis-64 flex-col gap-1.5 text-[13px] font-semibold text-zinc-700">
                                    Period
                                    <input type="text" placeholder="2018 – 2022" value={scPeriod} onChange={(e) => setScPeriod(e.target.value)} className="min-h-11 w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm font-normal text-zinc-900 focus:border-indigo-800 focus:outline-2 focus:outline-indigo-800" />
                                </label>
                            </div>
                        </div>

                    </section>

                    {/* 5. Projects */}
                    <section className="flex flex-col gap-4 rounded-2xl border border-zinc-200 bg-white p-7">
                        <h2 className="text-xl font-bold text-indigo-800">5. Projects</h2>
                        <div className="flex flex-col gap-4 rounded-xl border border-dashed border-zinc-400 bg-zinc-50 p-5">
                            <label className="flex min-w-0 flex-col gap-1.5 text-[13px] font-semibold text-zinc-700">
                                Project name
                                <input type="text" placeholder="Portfolio website" value={project} onChange={(e) => setProject(e.target.value)} className="min-h-11 w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm font-normal text-zinc-900 focus:border-indigo-800 focus:outline-2 focus:outline-indigo-800" />
                            </label>
                            <label className="flex min-w-0 flex-col gap-1.5 text-[13px] font-semibold text-zinc-700">
                                Description
                                <textarea rows="2" placeholder="One line about the project." value={projectDes} onChange={(e) => setProjectDes(e.target.value)} className="w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm font-normal leading-normal text-zinc-900 focus:border-indigo-800 focus:outline-2 focus:outline-indigo-800"></textarea>
                            </label>

                        </div>
                    </section>

                    {/* 6. Skills and languages */}
                    <section className="flex flex-col gap-4 rounded-2xl border border-zinc-200 bg-white p-7">
                        <h2 className="text-xl font-bold text-indigo-800">6. Skills and languages</h2>
                        <label className="flex min-w-0 flex-col gap-1.5 text-[13px] font-semibold text-zinc-700">
                            Skills
                            <input type="text" placeholder="HTML & CSS, JavaScript, React, Node.js" value={skills} onChange={(e) => setSkills(e.target.value)} className="min-h-11 w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm font-normal text-zinc-900 focus:border-indigo-800 focus:outline-2 focus:outline-indigo-800" />
                            <span className="text-xs font-normal text-zinc-600">Separate skills with commas.</span>
                        </label>
                        <label className="flex min-w-0 flex-col gap-1.5 text-[13px] font-semibold text-zinc-700">
                            Languages
                            <input type="text" placeholder="Bangla (native), English (fluent)" value={languages} onChange={(e) => setLanguages(e.target.value)} className="min-h-11 w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm font-normal text-zinc-900 focus:border-indigo-800 focus:outline-2 focus:outline-indigo-800" />
                            <span className="text-xs font-normal text-zinc-600">Separate languages with commas.</span>
                        </label>
                    </section>

                    {/* Buttons */}
                    <div className="flex flex-wrap justify-end gap-3">
                        <button type="reset" className="min-h-12 rounded-lg border border-zinc-400 bg-white px-5 text-[15px] font-semibold" onClick={clear}>Clear form</button>
                        <button className="min-h-12 rounded-lg bg-indigo-800 px-6 text-[15px] font-semibold text-white hover:bg-indigo-900" onClick={handlePreview}>Preview my CV</button>
                    </div>

                </div>
            </div>


{
    loader
    ?    <div className='flex items-center justify-center fixed w-full h-screen bg-transparent top-0'>
                <CircularProgress
                    height="50"
                    width="50"
                    color="#000000"
                    ariaLabel="circular-progress-loading"
                    wrapperStyle={{}}
                    wrapperClass="wrapper-class"
                    visible={true}
                    strokeWidth={2}
                    animationDuration={1}
                />
            </div>
    :''
}

        


        </>
    )
}

export default Form
