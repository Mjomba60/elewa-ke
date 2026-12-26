import linkedin from "../Assets/linkedin.svg"
import Aos from "aos"
import { useEffect } from "react"
import { teammembers, Members } from "../data/teamandmanagment"
import Carousel from "./carousel"
import { Link } from "react-router-dom"
import Slider from "react-slick"

export default function TeamManagement() {

    useEffect(() => {
        Aos.init()
    })

    const membersrender = teammembers.map((member: Members) => {
        return <TeamCard key={member.name} member={member} />

    })


    return (
        <div id="Team">
            <div id="nav">
                <h1 data-aos="zoom-in-left" data-aos-duration="700" data-aos-easing="ease-in-sine">Team and Management</h1>
            </div>
            <div className="teamlist">
                {membersrender}
            </div>
            {/* <Slider
                dots={true}
                infinite={true}
                centerMode={true}
                // adaptiveHeight={true}
                fade={true}
                autoplay={true}
                autoplaySpeed={2500}
                slidesToShow={3}>
                {membersrender}
            </Slider>
            <Carousel>
                {membersrender}
            </Carousel> */}


        </div>
    )
}

function TeamCard({ member }: any) {

    useEffect(() => {
        Aos.init()
    })

    return (
        <div data-aos="zoom-in-left" data-aos-duration="700" data-aos-easing="ease-in-sine" className="teamcard">
            <img src={member.img} alt="" />
            <div className="teamcardtext">
                <p>{member.name}</p>
                <p>{member.role}</p>
                <Link to={member.linkedin_url} className="link">
                    <LinkedinIcon />
                </Link>
            </div>
        </div>
    )
}

function LinkedinIcon() {

    return (
        <svg className="w-6 h-6 text-gray-800 dark:text-white" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" fill="#d1e2ff" viewBox="0 0 24 24">
            <path fill-rule="evenodd" d="M12.51 8.796v1.697a3.738 3.738 0 0 1 3.288-1.684c3.455 0 4.202 2.16 4.202 4.97V19.5h-3.2v-5.072c0-1.21-.244-2.766-2.128-2.766-1.827 0-2.139 1.317-2.139 2.676V19.5h-3.19V8.796h3.168ZM7.2 6.106a1.61 1.61 0 0 1-.988 1.483 1.595 1.595 0 0 1-1.743-.348A1.607 1.607 0 0 1 5.6 4.5a1.601 1.601 0 0 1 1.6 1.606Z" clip-rule="evenodd" />
            <path d="M7.2 8.809H4V19.5h3.2V8.809Z" />
        </svg>

    )
}